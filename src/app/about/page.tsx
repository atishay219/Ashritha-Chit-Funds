import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export const metadata: Metadata = {
  title: "About Ashritha",
  description:
    "Corporate overview of Ashritha Chit Funds, Part of Ashritha Group, including brand identity, purpose, and links to disclosures and customer support.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Corporate Profile"
        title="About Ashritha Chit Funds"
        description="Part of Ashritha Group — providing clear educational resources on chit fund mechanics, illustrative calculations, and structured customer guidance."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
                Brand &amp; Group Identity
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                <strong className="font-semibold text-[var(--color-navy)]">
                  Ashritha Chit Funds
                </strong>{" "}
                operates under the group identity{" "}
                <strong className="font-semibold text-[var(--color-navy)]">
                  Part of Ashritha Group
                </strong>
                . This website serves as a corporate informational platform
                designed to explain chit fund principles in plain, structured
                language.
              </p>
            </div>

            <div className="corporate-rule pt-8">
              <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
                Company Purpose
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                Our purpose on this platform is educational clarity: helping
                prospective visitors and existing members understand key
                terminology—such as subscribers, tickets, monthly contributions,
                selection processes, gross amounts, illustrative discounts, net
                illustrations, and continuing payment obligations—before
                reviewing formal agreements.
              </p>
            </div>

            <div className="corporate-rule pt-8">
              <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
                Corporate Information &amp; Verification Notice
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
                In accordance with our compliance standards, this informational
                build does not invent operating history, registration numbers,
                regulatory approvals, management biographies, or awards.
                Verified corporate registration details, official branch
                addresses, and approved legal disclosures must be confirmed and
                inserted prior to commercial publication.
              </p>
            </div>

            <DisclaimerBanner
              tone="draft"
              title="Pre-Publication Verification Requirement"
              body="Publication of official company particulars requires formal verification of legal entity details, applicable regulatory requirements, approved disclosures, and official contact channels."
            />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6">
              <h3 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
                Related Corporate Pages
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/disclosures"
                    className="flex items-center justify-between font-medium text-[var(--color-teal)] hover:underline"
                  >
                    <span>Disclosures &amp; Legal Notice</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/support"
                    className="flex items-center justify-between font-medium text-[var(--color-teal)] hover:underline"
                  >
                    <span>Customer Support</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="flex items-center justify-between font-medium text-[var(--color-teal)] hover:underline"
                  >
                    <span>Privacy Notice</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/visit-checklist"
                    className="flex items-center justify-between font-medium text-[var(--color-teal)] hover:underline"
                  >
                    <span>Customer Visit Checklist</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
