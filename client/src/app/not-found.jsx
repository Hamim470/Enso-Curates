import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-lg py-16 text-center">
      <p className="font-mono text-sm font-medium text-ink-muted">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 text-ink-secondary">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover motion-reduce:transition-none"
        >
          Go to Home
        </Link>
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center rounded-md border border-border-strong bg-canvas px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle motion-reduce:transition-none"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
