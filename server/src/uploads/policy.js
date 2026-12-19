import { fileTypeFromBuffer } from "file-type";
import { imageSize } from "image-size";
import { v2 as cloudinary } from "cloudinary";
import multer from "multer";

const MAX_IMAGE_PIXELS = 25_000_000;
const IMAGE_FORMATS = new Set(["jpg", "png", "webp"]);
const COMPLAINT_FORMATS = new Set([...IMAGE_FORMATS, "pdf"]);
export const UPLOAD_LIMITS = Object.freeze({
  product: { maxFileBytes: 5 * 1024 * 1024, maxFiles: 6 },
  review: { maxFileBytes: 3 * 1024 * 1024, maxFiles: 3 },
  complaint: { maxFileBytes: 5 * 1024 * 1024, maxFiles: 3 },
  return: { maxFileBytes: 5 * 1024 * 1024, maxFiles: 4 },
});
export const MAX_SUBMISSION_BYTES = 15 * 1024 * 1024;

export class UploadPolicyError extends Error {
  constructor(message, status = 415) {
    super(message);
    this.name = "UploadPolicyError";
    this.status = status;
    this.code = "FILE_TYPE_NOT_ALLOWED";
  }
}

export function validateUploadSubmission(files, { context } = {}) {
  const limits = UPLOAD_LIMITS[context];
  if (!limits) throw new UploadPolicyError("This upload context is not allowed.", 400);
  if (!Array.isArray(files) || files.length === 0) throw new UploadPolicyError("At least one file is required.", 400);
  if (files.length > limits.maxFiles) throw new UploadPolicyError("Too many files for this submission.", 413);
  let total = 0;
  for (const file of files) {
    const size = file?.size ?? file?.buffer?.length ?? 0;
    if (!Number.isInteger(size) || size <= 0) throw new UploadPolicyError("Empty files are not allowed.", 400);
    if (size > limits.maxFileBytes) throw new UploadPolicyError("A file exceeds the size limit for this upload.", 413);
    total += size;
  }
  if (total > MAX_SUBMISSION_BYTES) throw new UploadPolicyError("The combined files exceed the 15 MB submission limit.", 413);
  return files;
}

export function createUploadMiddleware(context) {
  const limits = UPLOAD_LIMITS[context];
  if (!limits) throw new UploadPolicyError("This upload context is not allowed.", 400);
  return multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: limits.maxFileBytes, files: limits.maxFiles },
  }).array("files", limits.maxFiles);
}

/** Validate bytes, not client-supplied MIME type or filename. */
export async function validateUpload(buffer, { context = "product" } = {}) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new UploadPolicyError("A valid file is required.", 400);
  }
  if (!UPLOAD_LIMITS[context]) {
    throw new UploadPolicyError("This upload context is not allowed.", 400);
  }

  const detected = await fileTypeFromBuffer(buffer);
  const allowed = context === "complaint" ? COMPLAINT_FORMATS : IMAGE_FORMATS;
  if (!detected || !allowed.has(detected.ext)) {
    throw new UploadPolicyError("This file type is not allowed.");
  }

  if (detected.ext !== "pdf") {
    let dimensions;
    try {
      dimensions = imageSize(buffer);
    } catch {
      throw new UploadPolicyError("The image file is invalid.", 400);
    }
    if (!dimensions.width || !dimensions.height || dimensions.width * dimensions.height > MAX_IMAGE_PIXELS) {
      throw new UploadPolicyError("Images must not exceed 25 megapixels.", 400);
    }
  }

  return { format: detected.ext, mimeType: detected.mime };
}

/** Configure the server-side Cloudinary SDK; credentials remain in env only. */
export function configureCloudinary(env = process.env) {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error("Cloudinary server configuration is incomplete.");
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

export function cloudinaryUploadOptions({ context = "image", complaintPrivate = true } = {}) {
  if (context === "image") return {
    resource_type: "image",
    allowed_formats: [...IMAGE_FORMATS],
    folder: "enso-curates/images",
  };
  if (!UPLOAD_LIMITS[context]) {
    throw new UploadPolicyError("This upload context is not allowed.", 400);
  }
  const privateDelivery = context === "complaint" || context === "return";
  return {
    resource_type: context === "complaint" ? "raw" : "image",
    allowed_formats: context === "complaint" ? [...COMPLAINT_FORMATS] : [...IMAGE_FORMATS],
    folder: `enso-curates/${context}s`,
    ...(privateDelivery && complaintPrivate ? { type: "authenticated" } : {}),
  };
}

/** Creates client-safe signed parameters. The Cloudinary API secret is never returned. */
export function createSignedUploadParams({ context, publicId, timestamp = Math.floor(Date.now() / 1000), env = process.env, signer = cloudinary.utils }) {
  if (!UPLOAD_LIMITS[context]) throw new UploadPolicyError("This upload context is not allowed.", 400);
  if (!publicId || typeof publicId !== "string") throw new UploadPolicyError("A public ID is required.", 400);
  const options = cloudinaryUploadOptions({ context });
  const params = { timestamp, public_id: publicId, folder: options.folder, type: options.type ?? "upload" };
  const signature = signer.api_sign_request(params, env.CLOUDINARY_API_SECRET);
  return { cloudName: env.CLOUDINARY_CLOUD_NAME, apiKey: env.CLOUDINARY_API_KEY, ...params, signature };
}

/** Create a signed URL only after an authenticated owner/admin check. */
export async function createPrivateDeliveryUrl({ context, asset, user, isAdmin = false, signer = cloudinary.url, now = Date.now() }) {
  if (!user) throw new UploadPolicyError("Authentication required.", 401);
  if (context !== "complaint" && context !== "return") throw new UploadPolicyError("Private delivery is only available for cases.", 400);
  if (!asset || (!isAdmin && String(asset.ownerId) !== String(user.id))) throw new UploadPolicyError("Access denied.", 403);
  const expiresAt = Math.floor(now / 1000) + 300;
  return signer(asset.publicId, {
    resource_type: "image", type: "authenticated", sign_url: true,
    expires_at: expiresAt, secure: true,
  });
}

/** Fixed-window per-key limiter; inject a shared store when deploying multiple instances. */
export function createUploadRateLimiter({ limit = 10, windowMs = 60_000, store = new Map(), keyGenerator = (req) => req.user?.id ?? req.ip, clock = Date.now } = {}) {
  return (req, res, next) => {
    const key = keyGenerator(req);
    const now = clock();
    const current = store.get(key);
    const window = !current || now >= current.resetAt ? { count: 0, resetAt: now + windowMs } : current;
    window.count += 1;
    store.set(key, window);
    if (window.count > limit) {
      res.setHeader("Retry-After", String(Math.max(1, Math.ceil((window.resetAt - now) / 1000))));
      return res.status(429).json({ success: false, error: { code: "RATE_LIMITED", message: "Upload rate limit exceeded.", requestId: req.requestId } });
    }
    return next();
  };
}
