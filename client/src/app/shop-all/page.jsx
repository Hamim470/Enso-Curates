import Link from "next/link";
import ShopCatalog from "@/components/catalog/ShopCatalog";
import { SAMPLE_PRODUCTS } from "@/fixtures/dev/sampleProducts";

export const metadata = {
  title: "Shop All",
  description: "Explore the complete Enso Curates product collection.",
};

export default function ShopAllPage() {
  return (
    <section aria-labelledby="shop-all-heading" className="space-y-8">
      <div>
        <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/products" className="hover:text-ink">
                Products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink-secondary">Shop All</li>
          </ol>
        </nav>

        <h1
          id="shop-all-heading"
          className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl"
        >
          Shop All Products
        </h1>
        <p className="mt-2 max-w-2xl text-ink-secondary">
          Browse by collection, search by keyword, or narrow down to available offers and in-stock essentials.
        </p>
      </div>

      <ShopCatalog products={SAMPLE_PRODUCTS} />
    </section>
  );
}