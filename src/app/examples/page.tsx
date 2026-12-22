import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ExampleComparisonClient } from "@/components/ExampleComparisonClient";
import { EXAMPLE_DISCLAIMER, FINANCIAL_EXAMPLES } from "@/data/examples";
import { formatINR } from "@/lib/calculations";

export const metadata: Metadata = {
  title: "Financial Examples & Comparison",
  description:
    "Explore three fictional educational chit fund examples (Example A, Example B, Example C) and compare them side by side.",
};

export default function ExamplesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Educational Illustrations"
        title="Financial Examples & Comparison"
        description="Review three fictional educational examples to understand how ticket counts, monthly contributions, gross amounts, illustrative discounts, and net illustrations work."
      />

      <section className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner
          title="Fictional Educational Examples Only"
          body={EXAMPLE_DISCLAIMER}
        />

        {/* Overview Cards */}
        <div>
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
            Illustrative Example Overview
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {FINANCIAL_EXAMPLES.map((example) => (
              <article
                key={example.slug}
                className="flex flex-col justify-between rounded-sm border border-[var(--color-border-strong)] bg-white p-6"
              >
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                    {example.months} Months &middot; {example.tickets} Tickets
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-[var(--color-navy)]">
                    {example.shortLabel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {example.summary}
                  </p>

                  <dl className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[var(--color-ink-muted)]">
                        Monthly / ticket
                      </dt>
                      <dd className="tabular-nums font-medium text-[var(--color-navy)]">
                        {formatINR(example.monthlyContributionPerTicket)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--color-ink-muted)]">
                        Gross amount
                      </dt>
                      <dd className="tabular-nums font-semibold text-[var(--color-navy)]">
                        {formatINR(example.grossAmount)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[var(--color-ink-muted)]">
                        Illustrative discount
                      </dt>
                      <dd className="tabular-nums font-medium text-[var(--color-ink)]">
                        {formatINR(example.illustrativeDiscount)}
                      </dd>
                    </div>
                    <div className="flex justify-between border-t border-[var(--color-border)] pt-2">
                      <dt className="font-semibold text-[var(--color-navy)]">
                        Illustrative net
                      </dt>
                      <dd className="tabular-nums font-semibold text-[var(--color-teal)]">
                        {formatINR(example.illustrativeNetAmount)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <Link
                  href={`/examples/${example.slug}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-[var(--color-teal)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
                >
                  <span>Open {example.shortLabel} Ledger</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* Side-by-side comparison */}
        <Suspense
          fallback={
            <div className="rounded-sm border border-[var(--color-border)] bg-white p-8 text-sm text-[var(--color-ink-muted)]">
              Loading comparison table...
            </div>
          }
        >
          <ExampleComparisonClient />
        </Suspense>
      </section>
    </div>
  );
}
