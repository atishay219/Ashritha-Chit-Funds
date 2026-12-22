import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WalkthroughInteractive } from "@/components/WalkthroughInteractive";
import { WALKTHROUGH_STEPS } from "@/data/walkthrough";

export const metadata: Metadata = {
  title: "How Chit Funds Work",
  description:
    "Step-by-step interactive walkthrough and plain-text guide covering subscribers, tickets, monthly contributions, selection, gross amount, discount, net amount, and continuing obligations.",
};

export default function HowItWorksPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Educational Guide"
        title="How Chit Funds Work"
        description="A structured walkthrough of chit fund terminology, mechanics, and ongoing obligations—presented both interactively and as a complete plain-text reference."
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <WalkthroughInteractive />
      </section>

      <section className="border-t border-[var(--color-border)] bg-[var(--color-paper-alt)]/45">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
              Complete Reference
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[var(--color-navy)]">
              Plain-Text Explanation of All Steps
            </h2>
            <p className="mt-3 text-base text-[var(--color-ink-muted)]">
              Read all eight stages in sequence below, or proceed to our
              illustrative financial examples to see how the figures relate.
            </p>
          </div>

          <ol className="mt-10 space-y-6">
            {WALKTHROUGH_STEPS.map((step) => (
              <li
                key={step.id}
                className="rounded-sm border border-[var(--color-border)] bg-white p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-xl font-semibold text-[var(--color-navy)]">
                    Step {step.stepNumber}: {step.title}
                  </h3>
                  <span className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                    {step.concept}
                  </span>
                </div>
                <p className="mt-3 text-base font-medium leading-relaxed text-[var(--color-ink)]">
                  {step.summary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {step.explanation}
                </p>
                <p className="mt-3 border-t border-[var(--color-border)] pt-3 text-sm text-[var(--color-navy)]">
                  <strong>Important distinction:</strong> {step.keyDistinction}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/examples"
              className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-teal)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
            >
              <span>Explore Financial Examples</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/questions"
              className="inline-flex items-center rounded-sm border border-[var(--color-border-strong)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
            >
              Read FAQs &amp; Glossary
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
