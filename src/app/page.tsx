import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  ClipboardCheck,
  HelpCircle,
  ShieldCheck,
} from "lucide-react";
import { EXAMPLE_DISCLAIMER, FINANCIAL_EXAMPLES } from "@/data/examples";
import { FAQ_ITEMS } from "@/data/faqs";
import { formatINR } from "@/lib/calculations";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function HomePage() {
  const featuredExample = FINANCIAL_EXAMPLES[0];
  const previewFaqs = FAQ_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Corporate Hero */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-navy)] text-[var(--color-paper)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-brass-soft)]">
            Part of Ashritha Group
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Structured Chit Fund Education &amp; Corporate Information
          </h1>
          <div className="brass-accent-rule mt-6" aria-hidden="true" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-paper)]/85">
            Ashritha Chit Funds presents clear, plain-language explanations of
            chit fund concepts, illustrative financial examples, and practical
            guidance to help visitors prepare informed questions.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-teal)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
            >
              <span>How Chit Funds Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/examples"
              className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/12"
            >
              <span>Explore Illustrative Examples</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-paper)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
              Corporate Identity
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[var(--color-navy)]">
              Ashritha Chit Funds
            </h2>
            <p className="mt-2 text-sm font-medium text-[var(--color-brass)]">
              Part of Ashritha Group
            </p>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[var(--color-ink-muted)] lg:col-span-7">
            <p>
              This corporate website provides transparent educational resources
              for visitors seeking to understand how a chit fund agreement
              operates, how contributions and illustrative discounts are
              structured, and what continuing obligations apply across a group
              term.
            </p>
            <p>
              This platform is purely informational. It does not collect
              personal data, process enrolments, or accept payments. Official
              legal disclosures and verified contact details are governed by
              approved corporate documentation.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-teal)] hover:underline"
              >
                <span>Read About Ashritha Chit Funds</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chit Fund Information Preview */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-paper-alt)]/55">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
                Core Concepts
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-[var(--color-navy)]">
                Understanding the Chit Structure
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-teal)] hover:underline"
            >
              <span>Full 8-step walkthrough</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-sm border border-[var(--color-border)] bg-white p-6">
              <BookOpen
                className="h-5 w-5 text-[var(--color-teal)]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-heading text-xl font-semibold text-[var(--color-navy)]">
                Subscribers &amp; Tickets
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                A subscriber holds one or more tickets, each representing a
                single unit of participation, scheduled contribution, and
                one-time selection eligibility.
              </p>
            </div>

            <div className="rounded-sm border border-[var(--color-border)] bg-white p-6">
              <Calculator
                className="h-5 w-5 text-[var(--color-teal)]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-heading text-xl font-semibold text-[var(--color-navy)]">
                Gross, Discount &amp; Net
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Gross amount equals ticket count multiplied by monthly
                contribution. Subtracting an illustrative discount yields the
                illustrative net amount.
              </p>
            </div>

            <div className="rounded-sm border border-[var(--color-border)] bg-white p-6">
              <ShieldCheck
                className="h-5 w-5 text-[var(--color-teal)]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-heading text-xl font-semibold text-[var(--color-navy)]">
                Continuing Obligations
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Selection in an earlier period does not end participation.
                Scheduled contributions continue for every remaining period of
                the agreement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Illustrative Financial Example */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-paper)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
                Educational Illustration
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-[var(--color-navy)]">
                Featured Illustrative Example
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                Explore how ticket count, monthly contribution, and an
                illustrative discount interact using our interactive calculation
                ledgers and side-by-side comparison tool.
              </p>
              <div className="mt-6">
                <DisclaimerBanner
                  title="Fictional Educational Illustration"
                  body={EXAMPLE_DISCLAIMER}
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/examples/${featuredExample.slug}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-teal)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
                >
                  <span>Inspect {featuredExample.shortLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/examples"
                  className="inline-flex items-center rounded-sm border border-[var(--color-border-strong)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
                >
                  Compare All Examples
                </Link>
              </div>
            </div>

            <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-baseline justify-between border-b border-[var(--color-border)] pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                    Fictional Sample Ledger
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-[var(--color-navy)]">
                    {featuredExample.shortLabel}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[var(--color-ink-muted)]">
                  {featuredExample.months} Months
                </span>
              </div>

              <dl className="mt-5 divide-y divide-[var(--color-border)] text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">Tickets</dt>
                  <dd className="tabular-nums font-medium text-[var(--color-navy)]">
                    {featuredExample.tickets}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">
                    Monthly contribution per ticket
                  </dt>
                  <dd className="tabular-nums font-medium text-[var(--color-navy)]">
                    {formatINR(featuredExample.monthlyContributionPerTicket)}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">Gross amount</dt>
                  <dd className="tabular-nums font-semibold text-[var(--color-navy)]">
                    {formatINR(featuredExample.grossAmount)}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[var(--color-ink-muted)]">
                    Illustrative discount
                  </dt>
                  <dd className="tabular-nums font-medium text-[var(--color-ink)]">
                    − {formatINR(featuredExample.illustrativeDiscount)}
                  </dd>
                </div>
                <div className="flex justify-between pt-4 pb-1">
                  <dt className="font-semibold text-[var(--color-navy)]">
                    Illustrative net amount
                  </dt>
                  <dd className="tabular-nums text-lg font-semibold text-[var(--color-teal)]">
                    {formatINR(featuredExample.illustrativeNetAmount)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Education Highlights & FAQ Preview */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-paper-alt)]/55">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
                Customer Education
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-[var(--color-navy)]">
                Prepare Before You Visit
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-muted)]">
                Review common questions, look up terminology in our glossary,
                and assemble a printable checklist of questions for your branch
                discussion.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  href="/questions"
                  className="flex items-center justify-between rounded-sm border border-[var(--color-border)] bg-white p-4 transition-colors hover:border-[var(--color-teal)]"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[var(--color-navy)]">
                    <HelpCircle
                      className="h-5 w-5 text-[var(--color-teal)]"
                      aria-hidden="true"
                    />
                    <span>Searchable FAQ &amp; Glossary</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-teal)]" aria-hidden="true" />
                </Link>
                <Link
                  href="/visit-checklist"
                  className="flex items-center justify-between rounded-sm border border-[var(--color-border)] bg-white p-4 transition-colors hover:border-[var(--color-teal)]"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[var(--color-navy)]">
                    <ClipboardCheck
                      className="h-5 w-5 text-[var(--color-teal)]"
                      aria-hidden="true"
                    />
                    <span>Interactive Visit Checklist</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-teal)]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between">
                <h3 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
                  Frequently Asked Questions
                </h3>
                <Link
                  href="/questions"
                  className="text-sm font-semibold text-[var(--color-teal)] hover:underline"
                >
                  View all FAQs
                </Link>
              </div>
              <div className="mt-5 divide-y divide-[var(--color-border)] rounded-sm border border-[var(--color-border)] bg-white">
                {previewFaqs.map((faq) => (
                  <div key={faq.id} className="p-5">
                    <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                      {faq.category}
                    </p>
                    <h4 className="mt-1 font-heading text-lg font-semibold text-[var(--color-navy)]">
                      {faq.question}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Assistance Section */}
      <section className="bg-[var(--color-paper)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-sm border border-[var(--color-border-strong)] bg-white p-8 sm:p-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Branch &amp; Support Information</span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-[var(--color-navy)] sm:text-3xl">
                Branch Directory &amp; Customer Support
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                Browse our sample branch directory structure or review our
                customer support guide for general inquiries, existing-member
                assistance, and grievance information.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/branches"
                className="inline-flex items-center rounded-sm bg-[var(--color-teal)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
              >
                View Branches
              </Link>
              <Link
                href="/support"
                className="inline-flex items-center rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-5 py-2.5 text-sm font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
              >
                Customer Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
