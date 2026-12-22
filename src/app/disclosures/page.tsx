import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export const metadata: Metadata = {
  title: "Disclosures",
  description:
    "Draft educational illustration disclaimers, company information disclosures, and legal placeholders for Ashritha Chit Funds.",
};

export default function DisclosuresPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Draft Legal & Compliance Copy"
        title="Disclosures"
        description="Important educational disclaimers, corporate information notices, and pre-publication legal placeholders."
      />

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner
          tone="draft"
          title="Status: Draft — Pending Approval"
          body="This legal and disclosure copy is clearly marked as draft until formally reviewed and approved. Publication requires verification of company information, applicable legal requirements, approved disclosures, and official contact details."
        />

        <div className="space-y-8 rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-10">
          <section>
            <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
              1. Educational Illustration Disclaimer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              All financial examples presented on this website—including Example
              A, Example B, and Example C—are fictional educational
              illustrations. They are provided solely to explain how ticket
              counts, monthly contributions, gross amounts, illustrative
              discounts, and illustrative net amounts relate mathematically.
              They must not be interpreted as available schemes, offers,
              quotations, or promised payouts.
            </p>
          </section>

          <section className="corporate-rule pt-6">
            <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
              2. Company Information Disclosures (Placeholder)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              Brand Name: <strong>Ashritha Chit Funds</strong> (Group Identity:{" "}
              <strong>Part of Ashritha Group</strong>).
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              [Placeholder: Verified legal entity name, registered office
              address, applicable statutory registration numbers, and
              regulatory particulars to be inserted upon formal approval.]
            </p>
          </section>

          <section className="corporate-rule pt-6">
            <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
              3. Legal Information Placeholders (Draft)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              [Placeholder: Governing chit fund legislation references,
              jurisdiction clauses, official grievance redressal officer details,
              and approved terms of use to be inserted prior to commercial
              publication.]
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
