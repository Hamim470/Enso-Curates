/**
 * Geometry-matched skeleton loader for ProductCard grids (zero layout shift).
 * @param {{ count?: number }} props
 */
export default function ProductGridSkeleton({ count = 4 }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading products"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-lg border border-border bg-canvas"
        >
          <div className="aspect-[4/3] w-full animate-pulse bg-surface-muted motion-reduce:animate-none" />
          <div className="p-4">
            <div className="h-3 w-1/2 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
            <div className="mt-2.5 h-4 w-5/6 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
            <div className="mt-4 h-4 w-1/3 animate-pulse rounded bg-surface-muted motion-reduce:animate-none" />
          </div>
        </div>
      ))}
    </div>
  );
}