
import Link from "next/link";
import { FOOTER_SECTIONS } from "@/config/navigation";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-subtle">
      <div className="container-page py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="whitespace-nowrap font-display text-xl font-semibold text-ink"
            >
              Enso Curates
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-secondary">
              Enso Curates brings together infant, baby, and children&apos;s
              products with parenting resources, product videos, genuine
              customer reviews, and support for complaints and returns.
            </p>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <nav key={section.heading} aria-label={section.heading}>
              <h2 className="text-sm font-semibold text-ink">
                {section.heading}
              </h2>

              <ul className="mt-3 space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-secondary transition-colors hover:text-ink motion-reduce:transition-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-xs text-ink-muted">
            &copy; Enso Curates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
