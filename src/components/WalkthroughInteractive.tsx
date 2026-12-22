"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { WALKTHROUGH_STEPS } from "@/data/walkthrough";

export function WalkthroughInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = WALKTHROUGH_STEPS[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === WALKTHROUGH_STEPS.length - 1;

  return (
    <div className="rounded-sm border border-[var(--color-border-strong)] bg-white">
      {/* Step selector bar */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-paper-alt)]/50 px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
            Interactive Walkthrough — Step {currentStep.stepNumber} of{" "}
            {WALKTHROUGH_STEPS.length}
          </p>
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border-strong)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Walkthrough steps"
          className="mt-4 flex flex-wrap gap-2"
        >
          {WALKTHROUGH_STEPS.map((step, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(index)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border)] bg-white text-[var(--color-ink-muted)] hover:border-[var(--color-navy)] hover:text-[var(--color-navy)]"
                }`}
              >
                {step.stepNumber}. {step.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active step panel */}
      <div className="p-6 sm:p-8" role="tabpanel">
        <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
          {currentStep.concept}
        </p>
        <h2 className="mt-2 font-heading text-2xl font-semibold text-[var(--color-navy)] sm:text-3xl">
          {currentStep.stepNumber}. {currentStep.title}
        </h2>
        <p className="mt-4 text-base font-medium leading-relaxed text-[var(--color-ink)]">
          {currentStep.summary}
        </p>
        <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
          {currentStep.explanation}
        </p>

        <div className="mt-6 rounded-sm border-l-2 border-[var(--color-brass)] bg-[var(--color-paper)] p-4">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]">
            Key Distinction
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
            {currentStep.keyDistinction}
          </p>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-[var(--color-border)] pt-5">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            disabled={isFirst}
            className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-border-strong)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <span className="tabular-nums text-xs font-medium text-[var(--color-ink-muted)]">
            {activeIndex + 1} / {WALKTHROUGH_STEPS.length}
          </span>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) =>
                Math.min(WALKTHROUGH_STEPS.length - 1, prev + 1)
              )
            }
            disabled={isLast}
            className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-teal)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
