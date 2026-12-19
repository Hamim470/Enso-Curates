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
