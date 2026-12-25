import Link from "next/link";

/**
 * Reusable empty state block matching DESIGN.md §8.
 * @param {{
 *   title: string,
 *   description: string,
 *   actionLabel?: string,
 *   actionHref?: string,
 *   onAction?: () => void,
 * }} props
 */
export default function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}) {
  return (
    <div className="rounded-lg border border-border bg-surface-subtle px-6 py-12 text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="mx-auto h-8 w-8 text-ink-muted"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M20 20l-3.5-3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <h2 className="mt-4 font-display text-xl font-semibold text-ink">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
        {description}
      </p>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex min-h-11 items-center rounded-md border border-border-strong bg-canvas px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted motion-reduce:transition-none"
        >
          {actionLabel}
        </Link>
      )}

      {actionLabel && !actionHref && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex min-h-11 items-center rounded-md border border-border-strong bg-canvas px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted motion-reduce:transition-none"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}