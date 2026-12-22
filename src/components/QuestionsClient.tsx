"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  Search,
} from "lucide-react";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FaqCategory,
  GLOSSARY_TERMS,
} from "@/data/faqs";
import { addFaqToChecklist, loadChecklistState } from "@/lib/checklist-storage";

export function QuestionsClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    FaqCategory | "All"
  >("All");
  const [expandedIds, setExpandedIds] = useState<string[]>([
    FAQ_ITEMS[0].id,
  ]);
  const [addedIds, setAddedIds] = useState<string[]>([]);
  const [glossaryQuery, setGlossaryQuery] = useState("");

  useEffect(() => {
    const state = loadChecklistState();
    setAddedIds(state.customQuestions.map((q) => q.id));
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesQuery =
      normalizedQuery === "" ||
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const normalizedGlossaryQuery = glossaryQuery.trim().toLowerCase();
  const filteredGlossary = GLOSSARY_TERMS.filter(
    (entry) =>
      normalizedGlossaryQuery === "" ||
      entry.term.toLowerCase().includes(normalizedGlossaryQuery) ||
      entry.definition.toLowerCase().includes(normalizedGlossaryQuery)
  );

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToChecklist = (
    id: string,
    question: string,
    category: string
  ) => {
    addFaqToChecklist({ id, question, category });
    setAddedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-14">
      {/* Search & Category Controls */}
      <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex-1">
            <label
              htmlFor="faq-search"
              className="block text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]"
            >
              Search Questions
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by keyword, topic, or term..."
                className="w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] py-2.5 pr-4 pl-10 text-sm text-[var(--color-navy)] focus:border-[var(--color-teal)] focus:outline-none"
              />
            </div>
          </div>

          <Link
            href="/visit-checklist"
            className="inline-flex shrink-0 items-center justify-center rounded-sm border border-[var(--color-teal)] bg-[var(--color-paper)] px-4 py-2.5 text-sm font-medium text-[var(--color-teal)] transition-colors hover:bg-[var(--color-teal)] hover:text-white"
          >
            View Visit Checklist ({addedIds.length} added from FAQs)
          </Link>
        </div>

        {/* Category Pills */}
        <div className="mt-6">
          <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-ink-muted)]">
            Filter by Category
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === "All"
                  ? "bg-[var(--color-navy)] text-white"
                  : "border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:border-[var(--color-navy)] hover:text-[var(--color-navy)]"
              }`}
            >
              All Categories
            </button>
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:border-[var(--color-navy)] hover:text-[var(--color-navy)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div>
        <div className="flex items-baseline justify-between">
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-navy)]">
            Frequently Asked Questions
          </h2>
          <span className="text-sm text-[var(--color-ink-muted)]">
            Showing {filteredFaqs.length} of {FAQ_ITEMS.length}
          </span>
        </div>

        {filteredFaqs.length === 0 ? (
          <div className="mt-6 rounded-sm border border-[var(--color-border)] bg-white p-8 text-center">
            <p className="font-heading text-lg font-semibold text-[var(--color-navy)]">
              No matching questions found
            </p>
            <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
              Try clearing your search term or selecting &ldquo;All
              Categories&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 rounded-sm bg-[var(--color-teal)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--color-teal-hover)]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 divide-y divide-[var(--color-border)] rounded-sm border border-[var(--color-border-strong)] bg-white">
            {filteredFaqs.map((faq) => {
              const isExpanded = expandedIds.includes(faq.id);
              const isAdded = addedIds.includes(faq.id);
              const panelId = `faq-panel-${faq.id}`;

              return (
                <div key={faq.id} className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-brass)]">
                        {faq.category}
                      </p>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => toggleExpanded(faq.id)}
                        className="mt-1 flex w-full items-start justify-between gap-4 text-left"
                      >
                        <span className="font-heading text-lg font-semibold text-[var(--color-navy)]">
                          {faq.question}
                        </span>
                        <span className="mt-1 shrink-0 text-[var(--color-teal)]">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <ChevronDown
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div id={panelId} className="mt-4 space-y-4">
                      <p className="text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                        {faq.answer}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3">
                        <div>
                          {faq.relatedLink && (
                            <Link
                              href={faq.relatedLink.href}
                              className="text-xs font-semibold text-[var(--color-teal)] hover:underline"
                            >
                              {faq.relatedLink.label} &rarr;
                            </Link>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddToChecklist(
                              faq.id,
                              faq.question,
                              faq.category
                            )
                          }
                          disabled={isAdded}
                          className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                            isAdded
                              ? "border border-[var(--color-teal)] bg-[var(--color-paper)] text-[var(--color-teal)]"
                              : "bg-[var(--color-teal)] text-white hover:bg-[var(--color-teal-hover)]"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Added to Visit Checklist</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Add to Visit Checklist</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Financial Terminology Glossary */}
      <div className="corporate-rule pt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-teal)]">
              Knowledge Centre
            </p>
            <h2 className="mt-1 font-heading text-2xl font-semibold text-[var(--color-navy)]">
              Financial Terminology Glossary
            </h2>
          </div>
          <div className="w-full sm:w-72">
            <label htmlFor="glossary-search" className="sr-only">
              Search glossary terms
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                aria-hidden="true"
              />
              <input
                id="glossary-search"
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Filter glossary terms..."
                className="w-full rounded-sm border border-[var(--color-border-strong)] bg-white py-2 pr-3 pl-9 text-sm text-[var(--color-navy)] focus:border-[var(--color-teal)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          {filteredGlossary.map((entry) => (
            <div
              key={entry.id}
              className="rounded-sm border border-[var(--color-border)] bg-white p-5"
            >
              <dt className="font-heading text-lg font-semibold text-[var(--color-navy)]">
                {entry.term}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {entry.definition}
              </dd>
              {entry.relatedHref && (
                <Link
                  href={entry.relatedHref}
                  className="mt-3 inline-block text-xs font-semibold text-[var(--color-teal)] hover:underline"
                >
                  Learn more &rarr;
                </Link>
              )}
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
