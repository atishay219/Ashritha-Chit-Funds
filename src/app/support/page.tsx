import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  FileText,
  HelpCircle,
  ShieldAlert,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export const metadata: Metadata = {
  title: "Customer Support",
  description:
    "Informational customer support guide for general inquiries, existing-member assistance, grievance information, branch directory, and visit checklist access.",
};

export default function SupportPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Help & Assistance"
        title="Customer Support"
        description="Informational guidance for general inquiries, existing-member questions, and grievance procedures—alongside direct access to our Branch Directory and Visit Checklist."
      />

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner
          title="Informational Resource Only"
          body="This page provides structured guidance and does not collect or submit personal inquiries online. Verified telephone numbers, official email addresses, and grievance officer details must be confirmed prior to public launch."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8">
            <HelpCircle
              className="h-5 w-5 text-[var(--color-teal)]"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-heading text-xl font-semibold text-[var(--color-navy)]">
              General Information Assistance
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              Visitors looking to understand chit fund terminology, contribution
              structures, or illustrative financial calculations can start with
              our step-by-step walkthrough and FAQ knowledge centre.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <Link
                href="/how-it-works"
                className="font-semibold text-[var(--color-teal)] hover:underline"
              >
                How Chit Funds Work &rarr;
              </Link>
              <Link
                href="/questions"
                className="font-semibold text-[var(--color-teal)] hover:underline"
              >
                Questions &amp; Glossary &rarr;
              </Link>
            </div>
          </div>

          <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8">
            <FileText
              className="h-5 w-5 text-[var(--color-teal)]"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-heading text-xl font-semibold text-[var(--color-navy)]">
              Existing-Member Assistance
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              For existing-member matters—such as reviewing scheduled payment
              dates, agreement documentation, or selection records—please
              reference your written chit agreement and verified branch contact
              channels once published.
            </p>
            <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
              Note: Account statements, online payments, and member login are
              not provided on this website.
            </p>
          </div>

          <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8">
            <ShieldAlert
              className="h-5 w-5 text-[var(--color-teal)]"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-heading text-xl font-semibold text-[var(--color-navy)]">
              Complaints &amp; Grievance Information
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              Official grievance escalation procedures, designated officer
              names, and statutory contact channels are governed by approved
              corporate disclosures and will be published upon verification.
            </p>
            <Link
              href="/disclosures"
              className="mt-4 inline-block text-sm font-semibold text-[var(--color-teal)] hover:underline"
            >
              View Disclosures &rarr;
            </Link>
          </div>

          <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8">
            <Building2
              className="h-5 w-5 text-[var(--color-teal)]"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-heading text-xl font-semibold text-[var(--color-navy)]">
              Verified Contact Information
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              Verified corporate phone numbers, official email addresses, and
              registered office details are reserved as placeholders in this
              pre-publication build so no unverified contact details are
              displayed.
            </p>
          </div>
        </div>

        {/* Direct Access Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/branches"
            className="flex items-center justify-between rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper-alt)]/55 p-6 transition-colors hover:border-[var(--color-teal)]"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                Sample Directory
              </p>
              <h3 className="mt-1 font-heading text-xl font-semibold text-[var(--color-navy)]">
                Branch Directory Access
              </h3>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Browse fictional sample branch entries and filter by area.
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[var(--color-teal)]"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/visit-checklist"
            className="flex items-center justify-between rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper-alt)]/55 p-6 transition-colors hover:border-[var(--color-teal)]"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                Visit Preparation
              </p>
              <h3 className="mt-1 font-heading text-xl font-semibold text-[var(--color-navy)]">
                Customer Visit Checklist
              </h3>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Select, copy, or print questions for your branch visit.
              </p>
            </div>
            <ClipboardCheck
              className="h-5 w-5 shrink-0 text-[var(--color-teal)]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
