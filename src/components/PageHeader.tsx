import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  backLink?: {
    label: string;
    href: string;
  };
}

export function PageHeader({
  eyebrow,
  title,
  description,
  backLink,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-paper-alt)]/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {backLink && (
          <Link
            href={backLink.href}
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-teal)] transition-colors hover:text-[var(--color-teal-hover)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{backLink.label}</span>
          </Link>
        )}
        {eyebrow && (
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 font-heading text-3xl font-semibold text-[var(--color-navy)] sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h1>
        <div className="brass-accent-rule mt-5" aria-hidden="true" />
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
