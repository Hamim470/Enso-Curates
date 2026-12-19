import assert from "node:assert/strict";
import test from "node:test";
import { deflateSync } from "node:zlib";
import {
  cloudinaryUploadOptions,
  createPrivateDeliveryUrl,
  createSignedUploadParams,
  createUploadRateLimiter,
  UPLOAD_LIMITS,
  validateUpload,
  validateUploadSubmission,
} from "../src/uploads/policy.js";

// Valid 1x1 image files. PNG is constructed with a complete IHDR/IDAT/IEND;
// JPEG and WebP fixtures are compact valid single-pixel images.
const png = (width, height) => {
  const crc32 = (buf) => {
    let crc = -1;
    for (const byte of buf) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
    return (crc ^ -1) >>> 0;
  };
  const chunk = (type, data) => {
    const name = Buffer.from(type);
    const length = Buffer.alloc(4); length.writeUInt32BE(data.length);
    const checksum = Buffer.alloc(4); checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
    return Buffer.concat([length, name, data, checksum]);
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]), chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(Buffer.from([0, 0, 0, 0]))), chunk("IEND", Buffer.alloc(0)),
  ]);
};
const jpeg = Buffer.from("/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdAB//2Q==", "base64");
const webp = Buffer.from("UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEAAUAmJaQAA3AA/v89WAAAAA==", "base64");
const pdf = Buffer.from("%PDF-1.7\n");

test("accepts PNG, JPEG and WebP image signatures", async () => {
  for (const [buffer, format] of [[png(1, 1), "png"], [jpeg, "jpg"], [webp, "webp"]]) {
    assert.equal((await validateUpload(buffer)).format, format);
  }
});

test("rejects images exceeding 25 megapixels", async () => {
  await assert.rejects(validateUpload(png(5001, 5000)), /25 megapixels/);
});

test("allows PDF only for complaint context", async () => {
  assert.equal((await validateUpload(pdf, { context: "complaint" })).format, "pdf");
  await assert.rejects(validateUpload(pdf), /not allowed/);
});

test("rejects SVG, GIF, video, unknown, and spoofed content", async () => {
  for (const data of [
    Buffer.from("<svg xmlns=\"http://www.w3.org/2000/svg\"></svg>"),
    Buffer.from("GIF89a"),
    Buffer.from("\x00\x00\x00\x18ftypmp42"),
    Buffer.from("not a file"),
    Buffer.from("<svg>", "utf8"),
  ]) await assert.rejects(validateUpload(data), /not allowed|valid file/i);
});

test("Cloudinary options separate image and private complaint folders", () => {
  assert.deepEqual(cloudinaryUploadOptions(), {
    resource_type: "image", allowed_formats: ["jpg", "png", "webp"], folder: "enso-curates/images",
  });
  const complaint = cloudinaryUploadOptions({ context: "complaint" });
  assert.equal(complaint.resource_type, "raw");
  assert.equal(complaint.type, "authenticated");
  assert.ok(complaint.allowed_formats.includes("pdf"));
});

test("accepts exact per-context file-size and file-count boundaries", () => {
  for (const [context, { maxFileBytes, maxFiles }] of Object.entries(UPLOAD_LIMITS)) {
    const files = [{ size: maxFileBytes }, ...Array.from({ length: maxFiles - 1 }, () => ({ size: 1 }))];
    assert.equal(validateUploadSubmission(files, { context }), files, `${context} exact boundaries`);
  }
});

test("rejects per-context file sizes above their limits", () => {
  for (const [context, { maxFileBytes }] of Object.entries(UPLOAD_LIMITS)) {
    assert.throws(
      () => validateUploadSubmission([{ size: maxFileBytes + 1 }], { context }),
      (error) => error.status === 413,
      `${context} oversized file`,
    );
  }
});

test("rejects per-context file counts above their limits", () => {
  for (const [context, { maxFileBytes, maxFiles }] of Object.entries(UPLOAD_LIMITS)) {
    assert.throws(
      () => validateUploadSubmission(Array.from({ length: maxFiles + 1 }, () => ({ size: maxFileBytes })), { context }),
      (error) => error.status === 413,
      `${context} too many files`,
    );
  }
});

test("rejects empty files and unknown contexts", () => {
  assert.throws(() => validateUploadSubmission([{ size: 0 }], { context: "product" }), (error) => error.status === 400);
  assert.throws(() => validateUploadSubmission([{ size: 1 }], { context: "avatar" }), (error) => error.status === 400);
});

test("rejects submissions over 15 MB even when every file is under its context cap", () => {
  assert.throws(
    () => validateUploadSubmission(Array.from({ length: 4 }, () => ({ size: 4 * 1024 * 1024 })), { context: "return" }),
    (error) => error.status === 413,
  );
  assert.throws(
    () => validateUploadSubmission(Array.from({ length: 6 }, () => ({ size: 3 * 1024 * 1024 })), { context: "product" }),
    (error) => error.status === 413,
  );
});

test("signed upload params never expose api_secret and use private delivery for complaint/return", () => {
  const calls = [];
  const signer = { api_sign_request(params, secret) { calls.push({ params, secret }); return "mock-signature"; } };
  for (const context of ["product", "review", "complaint", "return"]) {
    const signed = createSignedUploadParams({ context, publicId: "asset-1", timestamp: 100, env: {
      CLOUDINARY_CLOUD_NAME: "demo", CLOUDINARY_API_KEY: "public-key", CLOUDINARY_API_SECRET: "mock-secret",
    }, signer });
    assert.equal("api_secret" in signed, false);
    assert.equal(signed.signature, "mock-signature");
    assert.equal(calls.at(-1).secret, "mock-secret");
    assert.equal(signed.type, ["complaint", "return"].includes(context) ? "authenticated" : "upload");
  }
});

test("upload submission validation rejects bad files before the uploader is called", async () => {
  let calls = 0;
  const upload = async (files, context) => {
    validateUploadSubmission(files, { context });
    for (const file of files) await validateUpload(file.buffer, { context });
    calls += 1;
  };
  await assert.rejects(upload([{ size: 1, buffer: Buffer.from("spoofed") }], "product"));
  assert.equal(calls, 0);
  await upload([{ size: png(1, 1).length, buffer: png(1, 1) }], "product");
  assert.equal(calls, 1);
});

test("rate limiter returns 429 with Retry-After after threshold", () => {
  let now = 1_000;
  const middleware = createUploadRateLimiter({ limit: 1, windowMs: 60_000, clock: () => now });
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(n) { this.code = n; return this; }, json(body) { this.body = body; return this; } };
  let nextCalls = 0;
  middleware({ ip: "127.0.0.1", requestId: "r1" }, res, () => { nextCalls += 1; });
  middleware({ ip: "127.0.0.1", requestId: "r2" }, res, () => { nextCalls += 1; });
  assert.equal(nextCalls, 1);
  assert.equal(res.code, 429);
  assert.equal(res.headers["Retry-After"], "60");
  assert.equal(res.body.error.code, "RATE_LIMITED");
});

test("private delivery requires authentication and owner/admin authorization, then signs short-lived URL", async () => {
  const signingCalls = [];
  const signer = (id, options) => { signingCalls.push({ id, options }); return "https://signed.example/file"; };
  const asset = { publicId: "private-file", ownerId: "owner-1" };
  await assert.rejects(createPrivateDeliveryUrl({ context: "complaint", asset, user: null, signer }), (e) => e.status === 401);
  await assert.rejects(createPrivateDeliveryUrl({ context: "return", asset, user: { id: "other" }, signer }), (e) => e.status === 403);
  assert.equal(signingCalls.length, 0);
  assert.equal(await createPrivateDeliveryUrl({ context: "complaint", asset, user: { id: "owner-1" }, signer, now: 1_000_000 }), "https://signed.example/file");
  assert.equal(await createPrivateDeliveryUrl({ context: "return", asset, user: { id: "admin" }, isAdmin: true, signer, now: 1_000_000 }), "https://signed.example/file");
  assert.equal(signingCalls[0].options.expires_at, 1_300);
  assert.equal(signingCalls[0].options.sign_url, true);
  assert.equal(signingCalls[0].options.type, "authenticated");
});
