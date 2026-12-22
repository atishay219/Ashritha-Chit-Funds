import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ExampleLedgerClient } from "@/components/ExampleLedgerClient";
import {
  EXAMPLE_DISCLAIMER,
  FINANCIAL_EXAMPLES,
  getExampleBySlug,
} from "@/data/examples";

interface ExampleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FINANCIAL_EXAMPLES.map((example) => ({
    slug: example.slug,
  }));
}

export async function generateMetadata({
  params,
}: ExampleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const example = getExampleBySlug(slug);
  if (!example) {
    return { title: "Example Not Found" };
  }
  return {
    title: example.shortLabel,
    description: example.summary,
  };
}

export default async function ExampleDetailPage({
  params,
}: ExampleDetailPageProps) {
  const { slug } = await params;
  const example = getExampleBySlug(slug);

  if (!example) {
    notFound();
  }

  return (
    <div>
      <PageHeader
        eyebrow="Illustrative Example Detail"
        title={example.title}
        description={example.summary}
        backLink={{ label: "Back to all examples", href: "/examples" }}
      />

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner
          title="Educational Illustration — Not an Available Scheme"
          body={EXAMPLE_DISCLAIMER}
        />

        <ExampleLedgerClient example={example} />

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
          <div className="flex flex-wrap gap-3">
            {FINANCIAL_EXAMPLES.map((other) => (
              <Link
                key={other.slug}
                href={`/examples/${other.slug}`}
                className={`rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
                  other.slug === example.slug
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border-strong)] bg-white text-[var(--color-navy)] hover:bg-[var(--color-paper-alt)]"
                }`}
              >
                {other.shortLabel}
              </Link>
            ))}
          </div>
          <Link
            href={`/examples?left=${example.slug}&right=${
              example.slug === "example-a" ? "example-b" : "example-a"
            }`}
            className="text-sm font-semibold text-[var(--color-teal)] hover:underline"
          >
            Compare {example.shortLabel} side by side &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
