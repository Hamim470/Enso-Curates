import { mapApiFieldErrors } from "@/lib/api";

/**
 * Extracts normalized field error messages from an API error object.
 * @param {import("@/lib/api").ApiErrorBody | null | undefined} error
 * @returns {Record<string, string>}
 */
export function getFieldErrors(error) {
  return mapApiFieldErrors(error);
}

/**
 * Builds consistent `aria-invalid` and `aria-describedby` props for a form field.
 * @param {string} fieldName
 * @param {Record<string, string>} fieldErrors
 * @param {string} [helperId]
 * @returns {{ "aria-invalid"?: boolean, "aria-describedby"?: string }}
 */
export function getFieldAriaProps(fieldName, fieldErrors, helperId) {
  const errorId = `${fieldName}-error`;
  const hasError = Boolean(fieldErrors && fieldErrors[fieldName]);
  const describedBy = [helperId, hasError ? errorId : null].filter(Boolean).join(" ");

  return {
    ...(hasError ? { "aria-invalid": true } : {}),
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
  };
}

/**
 * Focuses the first invalid input matching `fieldErrors` inside a form element.
 * @param {HTMLFormElement | null | undefined} formElement
 * @param {Record<string, string>} fieldErrors
 * @returns {boolean}
 */
export function focusFirstInvalidField(formElement, fieldErrors) {
  if (!formElement || !fieldErrors) return false;
  for (const fieldName of Object.keys(fieldErrors)) {
    const escaped = typeof CSS !== "undefined" && typeof CSS.escape === "function"
      ? CSS.escape(fieldName)
      : fieldName.replace(/["\\]/g, "\\$&");
    const target = formElement.querySelector(`[name="${escaped}"]`);
    if (target instanceof HTMLElement) {
      target.focus({ preventScroll: false });
      return true;
    }
  }
  return false;
}
