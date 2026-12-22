"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Printer, RotateCcw, Trash2 } from "lucide-react";
import {
  ChecklistQuestion,
  PREDEFINED_CHECKLIST_QUESTIONS,
} from "@/data/checklist";
import {
  DEFAULT_CHECKLIST_STATE,
  loadChecklistState,
  saveChecklistState,
} from "@/lib/checklist-storage";

export function VisitChecklistClient() {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    DEFAULT_CHECKLIST_STATE.selectedIds
  );
  const [removedPredefinedIds, setRemovedPredefinedIds] = useState<string[]>(
    []
  );
  const [customQuestions, setCustomQuestions] = useState<ChecklistQuestion[]>(
    []
  );
  const [copied, setCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadChecklistState();
    setSelectedIds(loaded.selectedIds);
    setRemovedPredefinedIds(loaded.removedPredefinedIds);
    setCustomQuestions(loaded.customQuestions);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveChecklistState({ selectedIds, removedPredefinedIds, customQuestions });
  }, [selectedIds, removedPredefinedIds, customQuestions, hydrated]);

  const activePredefined = PREDEFINED_CHECKLIST_QUESTIONS.filter(
    (q) => !removedPredefinedIds.includes(q.id)
  );

  const allQuestions: ChecklistQuestion[] = [
    ...activePredefined,
    ...customQuestions,
  ];

  const selectedQuestions = allQuestions.filter((q) =>
    selectedIds.includes(q.id)
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const removeQuestion = (item: ChecklistQuestion) => {
    if (item.source === "faq") {
      setCustomQuestions((prev) => prev.filter((q) => q.id !== item.id));
    } else {
      setRemovedPredefinedIds((prev) =>
        prev.includes(item.id) ? prev : [...prev, item.id]
      );
    }
    setSelectedIds((prev) => prev.filter((id) => id !== item.id));
  };

  const handleRestoreDefaults = () => {
    setRemovedPredefinedIds([]);
    setSelectedIds((prev) => {
      const merged = new Set([
        ...prev,
        ...PREDEFINED_CHECKLIST_QUESTIONS.map((q) => q.id),
      ]);
      return Array.from(merged);
    });
  };

  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  const handleSelectAll = () => {
    setSelectedIds(allQuestions.map((q) => q.id));
  };

  const handleCopySelected = async () => {
    if (selectedQuestions.length === 0) return;
    const formatted = [
      "Ashritha Chit Funds — Customer Visit Checklist",
      "Part of Ashritha Group",
      "",
      ...selectedQuestions.map((q, index) => `${index + 1}. ${q.text}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-8">
      {/* Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[var(--color-border-strong)] bg-white p-5">
        <div>
          <p className="text-sm font-semibold text-[var(--color-navy)]">
            <span data-testid="selected-count">{selectedQuestions.length}</span>{" "}
            of {allQuestions.length} questions selected
          </p>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Selections are stored only on your device.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {removedPredefinedIds.length > 0 && (
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)]"
            >
              Restore Default Questions
            </button>
          )}
          <button
            type="button"
            onClick={handleSelectAll}
            disabled={allQuestions.length === 0}
            className="rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Select All
          </button>
          <button
            type="button"
            onClick={handleClearSelection}
            disabled={selectedQuestions.length === 0}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2 text-xs font-medium text-[var(--color-navy)] transition-colors hover:bg-[var(--color-paper-alt)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Selection</span>
          </button>
          <button
            type="button"
            onClick={handleCopySelected}
            disabled={selectedQuestions.length === 0}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[var(--color-teal)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--color-teal-hover)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Selected</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            disabled={selectedQuestions.length === 0}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--color-navy)] bg-[var(--color-navy)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--color-navy-deep)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print Selected</span>
          </button>
        </div>
      </div>

      {/* Interactive Checklist */}
      {allQuestions.length === 0 ? (
        <div className="no-print rounded-sm border border-[var(--color-border)] bg-white p-8 text-center">
          <p className="font-heading text-lg font-semibold text-[var(--color-navy)]">
            Your Visit Checklist is empty
          </p>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            Restore the predefined questions or add questions from the FAQ
            Knowledge Centre.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={handleRestoreDefaults}
              className="rounded-sm bg-[var(--color-teal)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--color-teal-hover)]"
            >
              Restore Default Questions
            </button>
            <Link
              href="/questions"
              className="rounded-sm border border-[var(--color-border-strong)] bg-white px-4 py-2 text-xs font-medium text-[var(--color-navy)] hover:bg-[var(--color-paper)]"
            >
              Browse FAQs
            </Link>
          </div>
        </div>
      ) : (
        <div className="no-print divide-y divide-[var(--color-border)] rounded-sm border border-[var(--color-border-strong)] bg-white">
          {allQuestions.map((item) => {
            const checked = selectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 p-5"
              >
                <label className="flex flex-1 cursor-pointer items-start gap-3.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleSelect(item.id)}
                    className="mt-1 h-4 w-4 accent-[var(--color-teal)]"
                  />
                  <span>
                    <span className="block text-sm font-medium leading-relaxed text-[var(--color-navy)] sm:text-base">
                      {item.text}
                    </span>
                    <span className="mt-1 inline-block text-xs text-[var(--color-ink-muted)]">
                      {item.source === "faq" ? "Added from FAQs" : "Predefined"}
                      {item.category ? ` · ${item.category}` : ""}
                    </span>
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => removeQuestion(item)}
                  aria-label={`Remove question: ${item.text}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-[var(--color-border)] px-2.5 py-1 text-xs text-[var(--color-ink-muted)] hover:border-red-300 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Printable View */}
      <div className="print-only hidden">
        <h2 className="font-heading text-xl font-semibold">
          Ashritha Chit Funds — Customer Visit Checklist
        </h2>
        <p className="text-sm">Part of Ashritha Group</p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
          {selectedQuestions.map((q) => (
            <li key={q.id}>{q.text}</li>
          ))}
        </ol>
      </div>

      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[var(--color-border)] bg-[var(--color-paper-alt)]/55 p-6">
        <p className="text-sm text-[var(--color-ink-muted)]">
          Want to add more questions? Browse our categorised FAQ knowledge
          centre and click &ldquo;Add to Visit Checklist&rdquo;.
        </p>
        <Link
          href="/questions"
          className="rounded-sm bg-[var(--color-teal)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-teal-hover)]"
        >
          Browse FAQs
        </Link>
      </div>
    </div>
  );
}
