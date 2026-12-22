"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HelpCircle, Menu, X } from "lucide-react";
import { HELP_NAV_LINK, PRIMARY_NAV_LINKS } from "@/data/navigation";

function isActivePath(pathname: string, href: string): boolean {
  const normalizedPathname = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const normalizedHref = href === "/" ? "/" : href.replace(/\/+$/, "");
  if (normalizedHref === "/") {
    return normalizedPathname === "/";
  }
  return (
    normalizedPathname === normalizedHref ||
    normalizedPathname.startsWith(`${normalizedHref}/`)
  );
}

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-navy)] text-[var(--color-paper)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex flex-col focus-visible:outline-2 focus-visible:outline-[var(--color-brass)]"
        >
          <span className="font-heading text-xl font-semibold tracking-tight text-[var(--color-paper)] sm:text-2xl">
            Ashritha Chit Funds
          </span>
          <span className="text-xs tracking-[0.14em] uppercase text-[var(--color-brass-soft)]">
            Part of Ashritha Group
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV_LINKS.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/12 text-white underline decoration-[var(--color-brass)] decoration-2 underline-offset-8"
                    : "text-[var(--color-paper)]/85 hover:bg-white/8 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={HELP_NAV_LINK.href}
            aria-current={isActivePath(pathname, HELP_NAV_LINK.href) ? "page" : undefined}
            className="ml-3 inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-brass)] bg-[var(--color-teal)] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>{HELP_NAV_LINK.label}</span>
          </Link>
        </nav>

        {/* Mobile Controls: Visible Help Shortcut + Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href={HELP_NAV_LINK.href}
            className="inline-flex items-center gap-1 rounded-sm border border-[var(--color-brass)] bg-[var(--color-teal)] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>{HELP_NAV_LINK.label}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-sm border border-white/25 p-2 text-[var(--color-paper)] transition-colors hover:bg-white/10"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Compact Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-white/15 bg-[var(--color-navy-deep)] lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6"
          >
            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-medium tracking-wider uppercase text-[var(--color-brass-soft)]">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-1 rounded-sm px-2 py-1 text-xs font-medium text-[var(--color-paper)]/85 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            {PRIMARY_NAV_LINKS.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-white/12 text-white"
                      : "text-[var(--color-paper)]/85 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/support"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--color-teal)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--color-teal-hover)]"
            >
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>Customer Support</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
