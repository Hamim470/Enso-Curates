"use client";

import { useMemo, useState } from "react";
import EmptyState from "@/components/common/EmptyState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import ProductCard from "./ProductCard";

const PAGE_SIZE = 8;

const COLLECTION_OPTIONS = [
  { value: "all", label: "All collections" },
  { value: "infant", label: "Infant" },
  { value: "baby", label: "Baby" },
  { value: "boys", label: "Boys" },
  { value: "girls", label: "Girls" },
  { value: "special-child", label: "Special Child" },
  { value: "bags-accessories", label: "Bags & Accessories" },
  { value: "lifestyle", label: "Lifestyle" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

/**
 * Interactive catalog explorer with debounced search, filters, sorting, and pagination.
 * Currently operates on development sample data; replace source with `/api/products` in backend step.
 *
 * @param {{
 *   products: import("@/fixtures/dev/sampleProducts").ProductItem[],
 *   initialCollection?: string,
 * }} props
 */
export default function ShopCatalog({ products, initialCollection = "all" }) {
  const [searchInput, setSearchInput] = useState("");
  const [collection, setCollection] = useState(initialCollection);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [offersOnly, setOffersOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedQuery = useDebouncedValue(searchInput.trim().toLowerCase(), 300);

  const hasActiveFilters =
    searchInput.trim().length > 0 ||
    collection !== "all" ||
    inStockOnly ||
    offersOnly ||
    sortBy !== "newest";

  const filteredProducts = useMemo(() => {
    const result = products.filter((item) => {
      if (collection !== "all" && item.collection !== collection) return false;
      if (inStockOnly && !item.inStock) return false;
      if (offersOnly && !item.isOffer) return false;

      if (debouncedQuery) {
        const haystack = `${item.title} ${item.collectionLabel} ${item.category}`.toLowerCase();
        if (!haystack.includes(debouncedQuery)) return false;
      }

      return true;
    });

    if (sortBy === "price-asc") {
      return [...result].sort((a, b) => a.priceBdt - b.priceBdt);
    }
    if (sortBy === "price-desc") {
      return [...result].sort((a, b) => b.priceBdt - a.priceBdt);
    }
    return [...result].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [products, collection, inStockOnly, offersOnly, debouncedQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageItems = filteredProducts.slice(startIndex, startIndex + PAGE_SIZE);

  const hasDemoItems = products.some((item) => item.isDemo);

  function resetFilters() {
    setSearchInput("");
    setCollection("all");
    setInStockOnly(false);
    setOffersOnly(false);
    setSortBy("newest");
    setCurrentPage(1);
  }

  return (
    <div className="space-y-6">
      {hasDemoItems && (
        <div
          role="note"
          className="rounded-md border border-border bg-surface-subtle px-4 py-3 text-sm text-ink-secondary"
        >
          Showing development sample products marked <span className="font-mono text-xs text-ink">[DEMO]</span>.
          Real supplier inventory will replace these once connected to the backend API.
        </div>
      )}

      {/* Search, filter, and sort toolbar */}
      <div className="rounded-lg border border-border bg-canvas p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <label htmlFor="catalog-search" className="block text-xs font-medium text-ink-secondary">
              Search products
            </label>
            <input
              id="catalog-search"
              type="search"
              value={searchInput}
              onChange={(event) => {
                setSearchInput(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by name, category, or age group"
              className="mt-1.5 min-h-11 w-full rounded-md border border-border-strong bg-canvas px-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="catalog-collection" className="block text-xs font-medium text-ink-secondary">
              Collection
            </label>
            <select
              id="catalog-collection"
              value={collection}
              onChange={(event) => {
                setCollection(event.target.value);
                setCurrentPage(1);
              }}
              className="mt-1.5 min-h-11 w-full rounded-md border border-border-strong bg-canvas px-3 text-sm text-ink focus:border-accent"
            >
              {COLLECTION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="catalog-sort" className="block text-xs font-medium text-ink-secondary">
              Sort by
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value);
                setCurrentPage(1);
              }}
              className="mt-1.5 min-h-11 w-full rounded-md border border-border-strong bg-canvas px-3 text-sm text-ink focus:border-accent"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-5">
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm text-ink-secondary">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) => {
                  setInStockOnly(event.target.checked);
                  setCurrentPage(1);
                }}
                className="h-4 w-4 rounded border-border-strong accent-accent"
              />
              <span>In stock only</span>
            </label>

            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm text-ink-secondary">
              <input
                type="checkbox"
                checked={offersOnly}
                onChange={(event) => {
                  setOffersOnly(event.target.checked);
                  setCurrentPage(1);
                }}
                className="h-4 w-4 rounded border-border-strong accent-accent"
              />
              <span>Offers only</span>
            </label>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <span className="tabular-nums text-ink-muted">
              {filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product grid or empty state */}
      {pageItems.length === 0 ? (
        <EmptyState
          title="No matching products"
          description="Try a different search term or clear your active filters to see all available items."
          actionLabel="Clear filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {pageItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Bounded pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
        >
          <p className="text-sm tabular-nums text-ink-muted">
            Page {safePage} of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              className="inline-flex min-h-11 items-center rounded-md border border-border-strong bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const active = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`inline-flex h-11 min-w-11 items-center justify-center rounded-md border px-3 text-sm font-medium tabular-nums transition-colors motion-reduce:transition-none ${
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-border-strong bg-canvas text-ink hover:bg-surface-subtle"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              className="inline-flex min-h-11 items-center rounded-md border border-border-strong bg-canvas px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
            >
              Next
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
