import Link from "next/link";
import ProductCard from "@/components/catalog/ProductCard";
import { SAMPLE_PRODUCTS } from "@/fixtures/dev/sampleProducts";

const FEATURED_COLLECTIONS = [
  { label: "Infant", href: "/infant", note: "Everyday newborn essentials" },
  { label: "Baby", href: "/baby", note: "Feeding, clothing & care" },
  { label: "Boys", href: "/boys", note: "Comfortable daily picks" },
  { label: "Girls", href: "/girls", note: "Soft, breathable styles" },
  { label: "Special Child", href: "/special-child", note: "Supportive care & learning" },
];

export default function HomePage() {
  const featuredSample = SAMPLE_PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-16 py-4 sm:space-y-20">
      {/* Hero section */}
      <section className="mx-auto max-w-3xl py-8 text-center sm:py-14">
        <h1 className="text-balance font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Calm, thoughtful essentials for growing families
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
          Discover infant, baby, and children&apos;s products alongside practical parenting
          guides, product videos, and clear support policies.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop-all"
            className="inline-flex min-h-11 items-center rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover motion-reduce:transition-none"
          >
            Shop All
          </Link>
          <Link
            href="/parents"
            className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-ink underline-offset-4 hover:underline"
          >
            Explore Parents Hub
          </Link>
        </div>
      </section>

      {/* Collection entry grid */}
      <section aria-labelledby="collections-heading" className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="collections-heading" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Browse by Collection
          </h2>
          <Link
            href="/products"
            className="shrink-0 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            All products
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FEATURED_COLLECTIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-lg border border-border bg-surface-subtle p-5 transition-colors hover:border-border-strong hover:bg-canvas motion-reduce:transition-none"
            >
              <h3 className="text-base font-semibold text-ink group-hover:text-accent">
                {item.label}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">{item.note}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated sample products */}
      <section aria-labelledby="featured-heading" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 id="featured-heading" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Curated Sample Picks
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Development sample records (<span className="font-mono text-xs">[DEMO]</span>) until real catalog data is connected.
            </p>
          </div>
          <Link
            href="/shop-all"
            className="shrink-0 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            View Shop All
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {featuredSample.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust & resources strip */}
      <section
        aria-label="Service highlights"
        className="grid grid-cols-1 gap-6 rounded-lg border border-border bg-surface-subtle p-6 sm:p-8 md:grid-cols-3"
      >
        <div>
          <h3 className="text-base font-semibold text-ink">Cash on Delivery</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            Available across Bangladesh with no extra COD fee. Delivery charges are clearly shown at checkout.
          </p>
        </div>
        <div>
          <h3 className="text-base font-semibold text-ink">7-Day Return Window</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            Request returns or exchanges within 7 days of delivery for eligible items.{" "}
            <Link href="/returns" className="font-medium text-accent underline-offset-4 hover:underline">
              Read policy
            </Link>
          </p>
        </div>
        <div>
          <h3 className="text-base font-semibold text-ink">Parenting Resources</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            Find care guides, buying tips, and product walkthrough videos organized by age and topic.{" "}
            <Link href="/videos" className="font-medium text-accent underline-offset-4 hover:underline">
              Watch videos
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}