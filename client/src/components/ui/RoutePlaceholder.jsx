import Link from "next/link";

/**
 * Reusable placeholder view for planned storefront routes until dedicated API/UI is wired.
 * @param {{
 *   title: string,
 *   summary: string,
 *   statusLabel?: string,
 *   primaryHref?: string,
 *   primaryLabel?: string,
 * }} props
 */
export default function RoutePlaceholder({
  title,
  summary,
  statusLabel = "Planned in roadmap",
  primaryHref = "/shop-all",
  primaryLabel = "Browse Shop All",
}) {
  return (
    <section className="mx-auto max-w-2xl space-y-5 py-6">
      <p className="text-xs font-medium text-ink-muted">{statusLabel}</p>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
        {title}
      </h1>
      <p className="text-base leading-relaxed text-ink-secondary">{summary}</p>
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href={primaryHref}
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover motion-reduce:transition-none"
        >
          {primaryLabel}
        </Link>
        <Link
          href="/"
          className="rounded-md border border-border-strong bg-canvas px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle motion-reduce:transition-none"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
