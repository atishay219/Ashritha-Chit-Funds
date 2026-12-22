import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Draft privacy notice explaining device-only interactions, zero personal data collection, and zero tracking or analytics.",
};

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Draft Policy Copy"
        title="Privacy Notice"
        description="How this informational website handles device-only interactions without collecting personal information or running tracking."
      />

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner
          tone="draft"
          title="Status: Draft — Pending Approval"
          body="This privacy copy is marked as draft until formally approved alongside official corporate disclosures prior to publication."
        />

        <div className="space-y-8 rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-10">
          <section>
            <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
              1. Device-Only Interactions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              Interactive features on this website—such as adjusting
              illustrative discounts, comparing examples, filtering branches,
              and assembling your Customer Visit Checklist—operate entirely
              within your browser. Your Visit Checklist selections are saved
              only in your device&rsquo;s local browser storage so they remain
              available while you browse.
            </p>
          </section>

          <section className="corporate-rule pt-6">
            <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
              2. No Collection or Transmission of Personal Information
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              This website is a static, frontend-only corporate information
              site. It does not include login portals, registration forms, KYC
              uploads, payment gateways, or lead submission forms, and it does
              not collect, store, or transmit personal information to any server
              or third party.
            </p>
          </section>

          <section className="corporate-rule pt-6">
            <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
              3. No Tracking or Analytics
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              This website does not use advertising trackers, third-party
              analytics scripts, or cross-site tracking cookies.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
