import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function NotFound() {
  return (
    <div>
      <PageHeader
        eyebrow="Page Not Found"
        title="404 — We could not find that page"
        description="The page you requested is not available or may have moved. Use the links below to return to our corporate information and educational resources."
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-[var(--color-border)] bg-white p-8">
          <h2 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
            Helpful Destinations
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center rounded-sm bg-[var(--color-teal)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
            >
              Return Home
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-5 py-2.5 text-sm font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
            >
              How Chit Funds Work
            </Link>
            <Link
              href="/examples"
              className="inline-flex items-center rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-5 py-2.5 text-sm font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
            >
              Financial Examples
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-5 py-2.5 text-sm font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
            >
              Customer Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
