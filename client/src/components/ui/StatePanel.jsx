"use client";

import Link from "next/link";

/**
 * @typedef {"loading" | "empty" | "unavailable" | "error" | "success" | "forbidden" | "unauthorized" | "not_found"} StateVariant
 */

const VARIANT_STYLES = {
  loading: "border-border bg-surface-subtle text-ink-secondary",
  empty: "border-border bg-canvas text-ink-secondary",
  unavailable: "border-border bg-surface-subtle text-ink-secondary",
  error: "border-error/40 bg-error-bg text-error",
  success: "border-success/40 bg-success-bg text-success",
  forbidden: "border-border bg-surface-subtle text-ink-secondary",
  unauthorized: "border-border bg-surface-subtle text-ink-secondary",
  not_found: "border-border bg-canvas text-ink-secondary",
};

/**
 * Shared accessible state panel for storefront and admin views.
 * @param {{
 *   variant?: StateVariant,
 *   title: string,
 *   description?: string,
 *   requestId?: string | null,
 *   actionLabel?: string,
 *   actionHref?: string,
 *   onAction?: () => void,
 * }} props
 */
export default function StatePanel({
  variant = "empty",
  title,
  description,
  requestId,
  actionLabel,
  actionHref,
  onAction,
}) {
  if (variant === "loading") {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="rounded-lg border border-border bg-surface-subtle p-6"
      >
        <p className="sr-only">{title}</p>
        <div className="space-y-3">
          <div className="h-4 w-48 rounded bg-surface-muted motion-safe:animate-pulse" />
          <div className="h-3 w-full max-w-md rounded bg-surface-muted motion-safe:animate-pulse" />
          <div className="h-3 w-2/3 max-w-sm rounded bg-surface-muted motion-safe:animate-pulse" />
        </div>
      </div>
    );
  }

  const isLiveStatus = variant === "success";
  const panelClass = VARIANT_STYLES[variant] ?? VARIANT_STYLES.empty;

  return (
    <div
      role={isLiveStatus ? "status" : "region"}
      aria-live={isLiveStatus ? "polite" : undefined}
      className={`rounded-lg border p-6 ${panelClass}`}
    >
      <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
      {description ? (
        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{description}</p>
      ) : null}
      {requestId ? (
        <p className="mt-2 font-mono text-xs text-ink-muted">
          Request ID: {requestId}
        </p>
      ) : null}

      {actionLabel && (onAction || actionHref) ? (
        <div className="mt-4">
          {onAction ? (
            <button
              type="button"
              onClick={onAction}
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-canvas hover:bg-accent-hover"
            >
              {actionLabel}
            </button>
          ) : (
            <Link
              href={actionHref}
              className="inline-block rounded-md bg-accent px-4 py-2 text-sm font-medium text-canvas hover:bg-accent-hover"
            >
              {actionLabel}
            </Link>
          )}
        </div>
      ) : null}
    </div>
  );
}