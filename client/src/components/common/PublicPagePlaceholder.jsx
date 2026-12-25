export default function PublicPagePlaceholder({ page }) {
  return (
    <section
      aria-labelledby="page-heading"
      className="mx-auto max-w-3xl py-12 text-center sm:py-20"
    >
      <h1
        id="page-heading"
        className="text-balance font-display text-3xl font-semibold sm:text-4xl"
      >
        {page.heading}
      </h1>

      <p className="mx-auto mt-4 max-w-xl text-ink-secondary">
        {page.description}
      </p>

      <p className="mt-8 text-sm text-ink-muted">
        This section is being prepared. Available content will appear here
        when published.
      </p>
    </section>
  );
}