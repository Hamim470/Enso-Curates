/**
 * @typedef {{ field: string, code: string, message: string }} ApiFieldError
 */

/**
 * @typedef {{ code: string, message: string, details?: unknown, fields?: ApiFieldError[], requestId?: string }} ApiErrorBody
 */

/**
 * @typedef {{
 *   ok: boolean,
 *   status: number,
 *   data: unknown,
 *   meta: unknown,
 *   error: ApiErrorBody | null,
 *   requestId: string | null,
 * }} NormalizedApiResponse
 */

const DEFAULT_TIMEOUT_MS = 15000;

/**
 * @returns {string}
 */
function getBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_API_URL ?? "";
  return raw.replace(/\/+$/, "");
}

/**
 * Shared API client that parses the Enso Curates JSON envelope with timeout support.
 * @param {string} path
 * @param {RequestInit & { timeoutMs?: number }} [options]
 * @returns {Promise<NormalizedApiResponse>}
 */
export async function apiRequest(path, options = {}) {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, headers, ...fetchOptions } = options;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${getBaseUrl()}${normalizedPath}`;

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      credentials: fetchOptions.credentials ?? "include",
      signal: fetchOptions.signal
  ? AbortSignal.any([fetchOptions.signal, controller.signal])
  : controller.signal,
      headers: {
        Accept: "application/json",
        ...(fetchOptions.body && !(fetchOptions.body instanceof FormData)
          ? { "Content-Type": "application/json" }
          : {}),
        ...headers,
      },
    });

    const headerRequestId = response.headers.get("X-Request-Id");
    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    if (payload && typeof payload === "object" && payload.success === true) {
      return {
        ok: true,
        status: response.status,
        data: payload.data ?? null,
        meta: payload.meta ?? null,
        error: null,
        requestId: headerRequestId,
      };
    }

    const bodyError =
      payload && typeof payload === "object" && payload.error && typeof payload.error === "object"
        ? payload.error
        : null;

    return {
      ok: false,
      status: response.status,
      data: null,
      meta: null,
      error: {
        code: String(bodyError?.code ?? (response.status === 0 ? "NETWORK_ERROR" : "HTTP_ERROR")),
        message: String(bodyError?.message ?? "Request failed."),
        details: bodyError?.details,
        fields: Array.isArray(bodyError?.fields) ? bodyError.fields : undefined,
        requestId: String(bodyError?.requestId ?? headerRequestId ?? "") || undefined,
      },
      requestId: headerRequestId ?? bodyError?.requestId ?? null,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      status: 0,
      data: null,
      meta: null,
      error: {
        code: isAbort ? "TIMEOUT" : "NETWORK_ERROR",
        message: isAbort
          ? "The request timed out. Please try again."
          : "Unable to reach the server. Check your connection.",
      },
      requestId: null,
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Maps `error.fields` from an API failure response into a `{ [field]: message }` map.
 * @param {ApiErrorBody | null | undefined} error
 * @returns {Record<string, string>}
 */
export function mapApiFieldErrors(error) {
  /** @type {Record<string, string>} */
  const fieldMap = {};
  if (!error || !Array.isArray(error.fields)) {
    return fieldMap;
  }

  for (const item of error.fields) {
    if (!item || typeof item.field !== "string") continue;
    if (!fieldMap[item.field]) {
      fieldMap[item.field] = String(item.message ?? "Invalid value.");
    }
  }
  return fieldMap;
}
