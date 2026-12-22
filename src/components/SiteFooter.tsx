import React from "react";
import Link from "next/link";
import { FOOTER_LINKS } from "@/data/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-strong)] bg-[var(--color-navy)] text-[var(--color-paper)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-heading text-xl font-semibold text-white">
              Ashritha Chit Funds
            </p>
            <p className="mt-1 text-xs tracking-[0.14em] uppercase text-[var(--color-brass-soft)]">
              Part of Ashritha Group
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-paper)]/80">
              An informational corporate website presenting chit fund concepts,
              fictional educational financial examples, and customer preparation
              resources.
            </p>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-heading text-sm font-semibold tracking-wider uppercase text-[var(--color-brass-soft)]">
              Corporate &amp; Customer Resources
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-paper)]/85 transition-colors hover:text-white hover:underline hover:decoration-[var(--color-brass)] hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-[var(--color-paper)]/70">
          <p>
            Educational Notice: All financial examples, sample branches, and draft
            legal placeholders on this website are for informational and
            illustrative purposes only. Publication of live commercial details
            requires verification of company information, applicable legal
            requirements, approved disclosures, and official contact details.
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()} Ashritha Chit Funds — Part of
            Ashritha Group.
          </p>
        </div>
      </div>
    </footer>
  );
}
