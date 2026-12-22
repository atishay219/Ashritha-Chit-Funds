"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { FinancialExample } from "@/data/examples";
import { computeExampleIllustration, formatINR } from "@/lib/calculations";

interface ExampleLedgerClientProps {
  example: FinancialExample;
}

export function ExampleLedgerClient({ example }: ExampleLedgerClientProps) {
  const [discountInput, setDiscountInput] = useState<string>(
    String(example.illustrativeDiscount)
  );

  const parsedDiscount =
    discountInput.trim() === "" ? 0 : Number(discountInput);
  const result = computeExampleIllustration(
    {
      ticketCount: example.tickets,
      monthlyContributionPerTicket: example.monthlyContributionPerTicket,
      illustrativeDiscount: example.illustrativeDiscount,
    },
    Number.isFinite(parsedDiscount) ? parsedDiscount : 0
  );

  const isModified =
    result.illustrativeDiscount !== example.illustrativeDiscount;

  const handleReset = () => {
    setDiscountInput(String(example.illustrativeDiscount));
  };

  const handleApplyAlternative = () => {
    setDiscountInput(String(result.alternativeDiscount));
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Annotated Calculation Ledger */}
        <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-4">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                Annotated Calculation Ledger
              </p>
              <h2 className="mt-1 font-heading text-2xl font-semibold text-[var(--color-navy)]">
                {example.shortLabel}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleReset}
              disabled={!isModified}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3 py-1.5 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Figures</span>
            </button>
          </div>

          <dl className="mt-5 divide-y divide-[var(--color-border)] text-sm">
            <div className="flex items-start justify-between gap-4 py-3.5">
              <div>
                <dt className="font-medium text-[var(--color-navy)]">Tickets</dt>
                <dd className="text-xs text-[var(--color-ink-muted)]">
                  Total participation units in this illustration
                </dd>
              </div>
              <dd className="tabular-nums font-semibold text-[var(--color-navy)]">
                {example.tickets}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-3.5">
              <div>
                <dt className="font-medium text-[var(--color-navy)]">Months</dt>
                <dd className="text-xs text-[var(--color-ink-muted)]">
                  Illustrative agreement duration
                </dd>
              </div>
              <dd className="tabular-nums font-semibold text-[var(--color-navy)]">
                {example.months}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-3.5">
              <div>
                <dt className="font-medium text-[var(--color-navy)]">
                  Monthly contribution per ticket
                </dt>
                <dd className="text-xs text-[var(--color-ink-muted)]">
                  Scheduled monthly contribution unit
                </dd>
              </div>
              <dd className="tabular-nums font-semibold text-[var(--color-navy)]">
                {formatINR(example.monthlyContributionPerTicket)}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-3.5">
              <div>
                <dt className="font-semibold text-[var(--color-navy)]">
                  Gross amount
                </dt>
                <dd className="text-xs text-[var(--color-ink-muted)]">
                  Rule: ticket count ({example.tickets}) &times; monthly
                  contribution ({formatINR(example.monthlyContributionPerTicket)})
                </dd>
              </div>
              <dd
                data-testid="gross-amount"
                className="tabular-nums text-base font-semibold text-[var(--color-navy)]"
              >
                {formatINR(result.grossAmount)}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-3.5">
              <div>
                <dt className="font-medium text-[var(--color-navy)]">
                  Illustrative discount
                </dt>
                <dd className="text-xs text-[var(--color-ink-muted)]">
                  Editable educational figure (original:{" "}
                  {formatINR(example.illustrativeDiscount)})
                </dd>
              </div>
              <dd
                data-testid="active-discount"
                className="tabular-nums font-medium text-[var(--color-ink)]"
              >
                &minus; {formatINR(result.illustrativeDiscount)}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 pt-4 pb-2">
              <div>
                <dt className="font-semibold text-[var(--color-navy)]">
                  Illustrative net amount
                </dt>
                <dd className="text-xs text-[var(--color-ink-muted)]">
                  Rule: gross amount &minus; illustrative discount
                </dd>
              </div>
              <dd
                data-testid="net-amount"
                className="tabular-nums text-xl font-semibold text-[var(--color-teal)]"
              >
                {formatINR(result.netIllustration)}
              </dd>
            </div>
          </dl>
        </div>

        {/* Interactive Controls & Alternative Discount */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6">
            <h3 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
              Adjust Illustrative Discount
            </h3>
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
              Edit the illustrative discount (up to{" "}
              {formatINR(result.grossAmount)}) to observe how the net
              illustration changes.
            </p>
            <div className="mt-4">
              <label
                htmlFor="discount-input"
                className="block text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]"
              >
                Illustrative Discount (INR)
              </label>
              <input
                id="discount-input"
                type="number"
                min={0}
                max={result.grossAmount}
                step={500}
                value={discountInput}
                onChange={(e) => setDiscountInput(e.target.value)}
                className="tabular-nums mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2.5 text-base font-medium text-[var(--color-navy)] focus:border-[var(--color-teal)] focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper-alt)]/55 p-6">
            <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
              Alternative Discount Calculation
            </p>
            <h3 className="mt-1 font-heading text-lg font-semibold text-[var(--color-navy)]">
              Half of Original Illustrative Discount
            </h3>
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
              Using half of the original{" "}
              {formatINR(example.illustrativeDiscount)} illustrative discount:
            </p>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-[var(--color-ink-muted)]">
                  Alternative discount
                </dt>
                <dd
                  data-testid="alternative-discount"
                  className="tabular-nums font-semibold text-[var(--color-navy)]"
                >
                  {formatINR(result.alternativeDiscount)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[var(--color-ink-muted)]">
                  Alternative net illustration
                </dt>
                <dd
                  data-testid="alternative-net"
                  className="tabular-nums font-semibold text-[var(--color-teal)]"
                >
                  {formatINR(result.alternativeNetIllustration)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleApplyAlternative}
                className="rounded-sm bg-[var(--color-teal)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)]"
              >
                Apply Alternative Discount
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-sm border border-[var(--color-border-strong)] bg-white px-4 py-2 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper)]"
              >
                Reset to Original
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Assumptions & Distinct Obligations */}
      <div className="rounded-sm border border-[var(--color-border)] bg-white p-6">
        <h3 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
          Assumptions &amp; Key Distinctions
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
          {example.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
          <li>
            <strong>Distinct concepts:</strong> Gross amount (
            {formatINR(result.grossAmount)}), illustrative net amount (
            {formatINR(result.netIllustration)}), and actual customer payment
            obligations across all {example.months} months are separate figures
            and should never be conflated.
          </li>
        </ul>
      </div>
    </div>
  );
}
