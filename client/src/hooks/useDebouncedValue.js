import { useEffect, useState } from "react";

/**
 * Returns a debounced copy of `value` after `delayMs` of inactivity.
 * Useful for search boxes so every keystroke does not trigger filtering or API calls.
 *
 * @template T
 * @param {T} value
 * @param {number} [delayMs=300]
 * @returns {T}
 */
export function useDebouncedValue(value, delayMs = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debouncedValue;
}