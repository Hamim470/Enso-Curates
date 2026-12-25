import Link from "next/link";
import { formatBdt } from "@/lib/format";

/**
 * Returns at most one quiet status label per DESIGN.md §6.
 * @param {{ inStock: boolean, isOffer: boolean, isDemo?: boolean }} product
 * @returns {string | null}
 */
function getCardLabel(product) {
  if (!product.inStock) return "Out of stock";
  if (product.isOffer) return "Offer";
  if (product.isDemo) return "Sample";
  return null;
}

/**
 * Reusable product card with fixed 4:3 media box to prevent layout shifts.
 * @param {{ product: import("@/fixtures/dev/sampleProducts").ProductItem }} props
 */
export default function ProductCard({ product }) {
  const statusLabel = getCardLabel(product);
  const showComparePrice =
    Number.isFinite(product.compareAtBdt) && product.compareAtBdt > product.priceBdt;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-canvas transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(22,32,31,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Link
        href={`/shop-all?highlight=${encodeURIComponent(product.slug)}`}
        className="flex h-full flex-col"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-subtle">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.imageAlt || product.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center text-ink-muted">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-8 w-8 opacity-60"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="9" cy="10" r="1.5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M21 15l-4.5-4.5L9 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="mt-2 text-xs">
                {product.isDemo ? "Sample image pending" : "Image unavailable"}
              </span>
            </div>
          )}

          {statusLabel && (
            <span className="absolute left-3 top-3 rounded-sm bg-canvas/95 px-2 py-0.5 text-xs font-medium text-ink">
              {statusLabel}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <p className="text-xs text-ink-muted">
            {product.collectionLabel} &middot; {product.category}
          </p>

          <h3 className="mt-1.5 line-clamp-2 text-[15px] font-semibold leading-snug text-ink">
            {product.title}
          </h3>

          <div className="mt-auto flex items-baseline gap-2 pt-3">
            <span className="text-[15px] font-semibold tabular-nums text-ink">
              {formatBdt(product.priceBdt)}
            </span>
            {showComparePrice && (
              <span className="text-xs tabular-nums text-ink-muted line-through">
                {formatBdt(product.compareAtBdt)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}