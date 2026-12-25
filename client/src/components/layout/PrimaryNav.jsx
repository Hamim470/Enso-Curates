"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PRIMARY_NAV_LINKS, SECONDARY_LINKS } from "@/config/navigation";

/**
 * Checks whether a nav href matches the current route.
 * @param {string} pathname
 * @param {string} href
 */
function isActivePath(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function ChevronIcon({ open }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
    >
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function PrimaryNav() {
  const pathname = usePathname();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const dropdownRef = useRef(null);
  const dropdownButtonRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const firstDropdownLinkRef = useRef(null);
  const mobileWasOpenRef = useRef(false);

  // Close desktop dropdown on outside click or Escape key.
  useEffect(() => {
    if (!dropdownOpen) return undefined;

    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        dropdownButtonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  // Manage mobile drawer focus, Escape, and background scroll.
  useEffect(() => {
    if (!mobileOpen) {
      if (mobileWasOpenRef.current) {
        mobileWasOpenRef.current = false;
        mobileButtonRef.current?.focus();
      }

      return undefined;
    }

    mobileWasOpenRef.current = true;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      const firstFocusable = mobileDrawerRef.current?.querySelector(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      firstFocusable?.focus();
    });

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  // Close open navigation panels when the route changes.
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  function handleDropdownTriggerKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setDropdownOpen(true);

      window.requestAnimationFrame(() => {
        firstDropdownLinkRef.current?.focus();
      });
    }
  }

  function handleMobileDrawerKeyDown(event) {
    if (event.key !== "Tab") return;

    const focusableElements = Array.from(
      mobileDrawerRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    ).filter((element) => element.getClientRects().length > 0);

    if (focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    const activeElement = document.activeElement;

    if (event.shiftKey) {
      if (
        activeElement === firstElement ||
        !mobileDrawerRef.current?.contains(activeElement)
      ) {
        event.preventDefault();
        lastElement.focus();
      }
    } else if (
      activeElement === lastElement ||
      !mobileDrawerRef.current?.contains(activeElement)
    ) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  function closeMobileDrawer() {
    setMobileOpen(false);
    setMobileProductsOpen(false);
  }

  return (
    <div className="container-page">
      {/* Desktop horizontal primary nav */}
      <nav
        aria-label="Primary"
        className="hidden h-[52px] items-center justify-between gap-4 lg:flex xl:gap-6"
      >
        <ul className="flex w-full items-center justify-between gap-3 xl:gap-5">
          {PRIMARY_NAV_LINKS.map((item) => {
            const active = isActivePath(pathname, item.href);

            if (item.children) {
              return (
                <li
                  key={item.href}
                  ref={dropdownRef}
                  className="relative shrink-0"
                >
                  <button
                    ref={dropdownButtonRef}
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-controls="products-dropdown-menu"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    onKeyDown={handleDropdownTriggerKeyDown}
                    className={`inline-flex h-[52px] items-center gap-1 whitespace-nowrap border-b-2 text-[13px] font-medium transition-colors duration-150 motion-reduce:transition-none xl:text-[13.5px] ${
                      active || dropdownOpen
                        ? "border-accent text-ink"
                        : "border-transparent text-ink-secondary hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronIcon open={dropdownOpen} />
                  </button>

                  {dropdownOpen && (
                    <div
                      id="products-dropdown-menu"
                      role="region"
                      aria-label="Products menu"
                      className="absolute left-0 top-full z-50 mt-1 w-56 rounded-lg border border-border bg-canvas p-1.5 shadow-[0_10px_30px_-10px_rgba(22,32,31,0.14),0_1px_2px_rgba(22,32,31,0.06)]"
                    >
                      <Link
                        ref={firstDropdownLinkRef}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        aria-current={
                          pathname === item.href ? "page" : undefined
                        }
                        className="block rounded-md px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle motion-reduce:transition-none"
                      >
                        Products Overview
                      </Link>

                      <div className="my-1 border-t border-border" />

                      <ul className="space-y-0.5">
                        {item.children.map((child) => {
                          const childActive = isActivePath(
                            pathname,
                            child.href,
                          );

                          return (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setDropdownOpen(false)}
                                aria-current={
                                  childActive ? "page" : undefined
                                }
                                className={`block rounded-md px-3 py-2 text-sm transition-colors motion-reduce:transition-none ${
                                  childActive
                                    ? "bg-accent-soft font-medium text-accent"
                                    : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                                }`}
                              >
                                {child.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </li>
              );
            }

            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-[52px] items-center whitespace-nowrap border-b-2 text-[13px] font-medium transition-colors duration-150 motion-reduce:transition-none xl:text-[13.5px] ${
                    active
                      ? "border-accent text-ink"
                      : "border-transparent text-ink-secondary hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile and tablet navigation */}
      <div className="flex h-14 items-center justify-between lg:hidden">
        <Link
          href="/"
          onClick={closeMobileDrawer}
          className="whitespace-nowrap font-display text-xl font-semibold text-ink"
        >
          Enso Curates
        </Link>

        <button
          ref={mobileButtonRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-subtle"
        >
          <MenuIcon open={mobileOpen} />
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 top-14 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={closeMobileDrawer}
            className="h-full flex-1 bg-ink/30"
          />

          <div
            id="mobile-nav-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onKeyDown={handleMobileDrawerKeyDown}
            className="h-full w-full max-w-xs overflow-y-auto border-l border-border bg-canvas px-4 py-5"
          >
            <nav aria-label="Mobile primary">
              <ul className="space-y-1">
                {PRIMARY_NAV_LINKS.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  if (item.children) {
                    return (
                      <li key={item.href}>
                        <button
                          type="button"
                          aria-expanded={mobileProductsOpen}
                          aria-controls="mobile-products-submenu"
                          onClick={() =>
                            setMobileProductsOpen((prev) => !prev)
                          }
                          className={`flex min-h-11 w-full items-center justify-between rounded-md px-3 text-left text-sm font-medium ${
                            active
                              ? "bg-accent-soft text-accent"
                              : "text-ink hover:bg-surface-subtle"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronIcon open={mobileProductsOpen} />
                        </button>

                        {mobileProductsOpen && (
                          <ul
                            id="mobile-products-submenu"
                            className="mt-1 space-y-1 border-l border-border pl-4"
                          >
                            <li>
                              <Link
                                href={item.href}
                                onClick={closeMobileDrawer}
                                aria-current={
                                  pathname === item.href ? "page" : undefined
                                }
                                className="flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-ink hover:bg-surface-subtle"
                              >
                                Products Overview
                              </Link>
                            </li>

                            {item.children.map((child) => {
                              const childActive = isActivePath(
                                pathname,
                                child.href,
                              );

                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={closeMobileDrawer}
                                    aria-current={
                                      childActive ? "page" : undefined
                                    }
                                    className={`flex min-h-11 items-center rounded-md px-3 text-sm ${
                                      childActive
                                        ? "bg-accent-soft font-medium text-accent"
                                        : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobileDrawer}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium ${
                          active
                            ? "bg-accent-soft text-accent"
                            : "text-ink hover:bg-surface-subtle"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="my-4 border-t border-border" />

            <nav aria-label="Resources and support">
              <ul className="space-y-1">
                {SECONDARY_LINKS.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMobileDrawer}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-11 items-center rounded-md px-3 text-sm ${
                          active
                            ? "bg-accent-soft font-medium text-accent"
                            : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}