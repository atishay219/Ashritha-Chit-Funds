"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeftRight, RotateCcw } from "lucide-react";
import {
  ExampleSlug,
  FINANCIAL_EXAMPLES,
  getExampleBySlug,
} from "@/data/examples";
import { calculateAlternativeDiscount, formatINR } from "@/lib/calculations";

const DEFAULT_LEFT: ExampleSlug = "example-a";
const DEFAULT_RIGHT: ExampleSlug = "example-b";

function isValidSlug(value: string | null): value is ExampleSlug {
  return (
    value === "example-a" || value === "example-b" || value === "example-c"
  );
}

export function ExampleComparisonClient() {
  const searchParams = useSearchParams();
  const paramLeft = searchParams.get("left");
  const paramRight = searchParams.get("right");

  const [leftSlug, setLeftSlug] = useState<ExampleSlug>(
    isValidSlug(paramLeft) ? paramLeft : DEFAULT_LEFT
  );
  const [rightSlug, setRightSlug] = useState<ExampleSlug>(
    isValidSlug(paramRight) ? paramRight : DEFAULT_RIGHT
  );

  useEffect(() => {
    if (isValidSlug(paramLeft)) {
      setLeftSlug(paramLeft);
    }
    if (isValidSlug(paramRight)) {
      setRightSlug(paramRight);
    }
  }, [paramLeft, paramRight]);

  const updateUrlParams = (nextLeft: ExampleSlug, nextRight: ExampleSlug) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("left", nextLeft);
    url.searchParams.set("right", nextRight);
    window.history.replaceState({}, "", url.toString());
  };

  const handleLeftChange = (next: ExampleSlug) => {
    setLeftSlug(next);
    updateUrlParams(next, rightSlug);
  };

  const handleRightChange = (next: ExampleSlug) => {
    setRightSlug(next);
    updateUrlParams(leftSlug, next);
  };

  const handleSwap = () => {
    setLeftSlug(rightSlug);
    setRightSlug(leftSlug);
    updateUrlParams(rightSlug, leftSlug);
  };

  const handleReset = () => {
    setLeftSlug(DEFAULT_LEFT);
    setRightSlug(DEFAULT_RIGHT);
    updateUrlParams(DEFAULT_LEFT, DEFAULT_RIGHT);
  };

  const leftExample = getExampleBySlug(leftSlug) ?? FINANCIAL_EXAMPLES[0];
  const rightExample = getExampleBySlug(rightSlug) ?? FINANCIAL_EXAMPLES[1];

  const rows = [
    {
      label: "Tickets",
      left: String(leftExample.tickets),
      right: String(rightExample.tickets),
    },
    {
      label: "Months",
      left: String(leftExample.months),
      right: String(rightExample.months),
    },
    {
      label: "Monthly contribution per ticket",
      left: formatINR(leftExample.monthlyContributionPerTicket),
      right: formatINR(rightExample.monthlyContributionPerTicket),
    },
    {
      label: "Gross amount",
      left: formatINR(leftExample.grossAmount),
      right: formatINR(rightExample.grossAmount),
    },
    {
      label: "Illustrative discount",
      left: formatINR(leftExample.illustrativeDiscount),
      right: formatINR(rightExample.illustrativeDiscount),
    },
    {
      label: "Illustrative net amount",
      left: formatINR(leftExample.illustrativeNetAmount),
      right: formatINR(rightExample.illustrativeNetAmount),
    },
    {
      label: "Alternative discount (50% of original)",
      left: formatINR(
        calculateAlternativeDiscount(leftExample.illustrativeDiscount)
      ),
      right: formatINR(
        calculateAlternativeDiscount(rightExample.illustrativeDiscount)
      ),
    },
  ];

  return (
    <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
            Side-by-Side Comparison
          </p>
          <h2 className="mt-1 font-heading text-2xl font-semibold text-[var(--color-navy)]">
            Compare Two Illustrative Examples
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Swap</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Selectors */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="compare-left"
            className="block text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]"
          >
            First Example
          </label>
          <select
            id="compare-left"
            value={leftSlug}
            onChange={(e) => handleLeftChange(e.target.value as ExampleSlug)}
            className="mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-navy)] focus:border-[var(--color-teal)] focus:outline-none"
          >
            {FINANCIAL_EXAMPLES.map((ex) => (
              <option key={ex.slug} value={ex.slug}>
                {ex.shortLabel} ({ex.tickets} tickets &times;{" "}
                {formatINR(ex.monthlyContributionPerTicket)})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="compare-right"
            className="block text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]"
          >
            Second Example
          </label>
          <select
            id="compare-right"
            value={rightSlug}
            onChange={(e) => handleRightChange(e.target.value as ExampleSlug)}
            className="mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-navy)] focus:border-[var(--color-teal)] focus:outline-none"
          >
            {FINANCIAL_EXAMPLES.map((ex) => (
              <option key={ex.slug} value={ex.slug}>
                {ex.shortLabel} ({ex.tickets} tickets &times;{" "}
                {formatINR(ex.monthlyContributionPerTicket)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border-strong)] bg-[var(--color-paper-alt)]/60">
              <th className="px-4 py-3 font-semibold text-[var(--color-navy)]">
                Illustration Detail
              </th>
              <th className="px-4 py-3 font-semibold text-[var(--color-navy)]">
                {leftExample.shortLabel}
              </th>
              <th className="px-4 py-3 font-semibold text-[var(--color-navy)]">
                {rightExample.shortLabel}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="px-4 py-3 text-[var(--color-ink-muted)]">
                  {row.label}
                </td>
                <td className="tabular-nums px-4 py-3 font-medium text-[var(--color-navy)]">
                  {row.left}
                </td>
                <td className="tabular-nums px-4 py-3 font-medium text-[var(--color-navy)]">
                  {row.right}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
