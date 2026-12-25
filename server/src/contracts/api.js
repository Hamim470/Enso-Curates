/**
 * @typedef {{ page: number, pageSize: number, total: number, totalPages: number }} Pagination
 */

/**
 * @typedef {{ pagination: Pagination }} ApiMeta
 */

/**
 * @template T
 * @typedef {{ success: true, data: T | null, meta?: ApiMeta }} ApiSuccess
 */

/**
 * @typedef {{ field: string, code: string, message: string }} ApiFieldError
 */

/**
 * @typedef {{ code: string, message: string, details?: unknown, fields?: ApiFieldError[], requestId: string }} ApiErrorBody
 */

/**
 * @typedef {{ success: false, error: ApiErrorBody }} ApiFailure
 */

/**
 * @param {import("express").Response} res
 * @param {unknown} data
 * @param {{ status?: number, meta?: ApiMeta }} [options]
 */
export function sendSuccess(res, data, options = {}) {
  /** @type {ApiSuccess<unknown>} */
  const payload = { success: true, data: data ?? null };
  if (options.meta) payload.meta = options.meta;
  return res.status(options.status ?? 200).json(payload);
}

/**
 * @param {import("express").Response} res
 * @param {ApiErrorBody & { status?: number }} params
 */
export function sendError(res, { status = 400, code, message, requestId, details, fields }) {
  /** @type {ApiErrorBody} */
  const error = { code, message, requestId };
  if (details !== undefined) error.details = details;
  if (fields?.length) error.fields = fields;
  return res.status(status).json({ success: false, error });
}

const FIELD_ERRORS = {
  required: ["REQUIRED", "This field is required."],
  minlength: ["TOO_SHORT", "This value is too short."],
  maxlength: ["TOO_LONG", "This value is too long."],
  min: ["OUT_OF_RANGE", "This value is out of range."],
  max: ["OUT_OF_RANGE", "This value is out of range."],
  enum: ["NOT_ALLOWED", "This value is not allowed."],
};

/**
 * Maps custom `fields` or Mongoose `errors` into safe ApiFieldError items.
 * @param {any} error
 * @returns {ApiFieldError[]}
 */
export function mapValidationErrors(error) {
  if (Array.isArray(error?.fields)) {
    return error.fields.map(({ field, code, message }) => ({ field, code, message }));
  }

  return Object.entries(error?.errors ?? {}).map(([field, item]) => {
    const [code, message] = FIELD_ERRORS[item?.kind] ?? ["INVALID_FORMAT", "Enter a valid value."];
    return { field, code, message };
  });
}