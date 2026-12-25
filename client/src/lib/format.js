/**
 * Formats a numeric price in Bangladeshi Taka (BDT) with `৳` symbol.
 * Omits trailing decimals for whole numbers (e.g., `৳1,250`).
 *
 * @param {number} amount
 * @returns {string}
 */
export function formatBdt(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return "৳0";
  }

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: Number.isInteger(numeric) ? 0 : 2,
    maximumFractionDigits: Number.isInteger(numeric) ? 0 : 2,
  }).format(numeric);

  return `৳${formatted}`;
}