import Link from "next/link";
import PrimaryNav from "./PrimaryNav";
import { UTILITY_LINKS } from "@/config/navigation";

export default function SiteHeader() {
  return (
    <>
      {/* Non-sticky top utility bar on desktop */}
      <div className="hidden border-b border-border bg-canvas lg:block">
        <div className="container-page flex h-10 items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap font-display text-xl font-semibold tracking-tight text-ink"
          >
            Enso Curates
          </Link>

          <nav aria-label="Utility" className="flex items-center gap-5">
            {UTILITY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[13px] font-medium text-ink-secondary transition-colors hover:text-ink motion-reduce:transition-none"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Single sticky primary navigation bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-canvas">
        <PrimaryNav />
      </header>
    </>
  );
}