"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Search } from "lucide-react";
import { SAMPLE_BRANCHES } from "@/data/branches";

const AREAS = ["All areas", "Central Area", "East Area"] as const;

export function BranchesClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState<string>("All areas");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBranches = SAMPLE_BRANCHES.filter((branch) => {
    const matchesArea =
      selectedArea === "All areas" || branch.area === selectedArea;
    const matchesQuery =
      normalizedQuery === "" ||
      branch.name.toLowerCase().includes(normalizedQuery) ||
      branch.area.toLowerCase().includes(normalizedQuery) ||
      branch.services.some((service) =>
        service.toLowerCase().includes(normalizedQuery)
      );
    return matchesArea && matchesQuery;
  });

  return (
    <div className="space-y-8">
      {/* Search and Area Filter */}
      <div className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <label
              htmlFor="branch-search"
              className="block text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]"
            >
              Search Sample Branches
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                aria-hidden="true"
              />
              <input
                id="branch-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by branch name, area, or service..."
                className="w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] py-2.5 pr-4 pl-10 text-sm text-[var(--color-navy)] focus:border-[var(--color-teal)] focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="branch-area"
              className="block text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]"
            >
              Filter by Local Area
            </label>
            <select
              id="branch-area"
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-paper)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-navy)] focus:border-[var(--color-teal)] focus:outline-none"
            >
              {AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredBranches.length === 0 ? (
        <div
          data-testid="branches-empty-state"
          className="rounded-sm border border-[var(--color-border)] bg-white p-10 text-center"
        >
          <p className="font-heading text-xl font-semibold text-[var(--color-navy)]">
            No sample branches match your search
          </p>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            Clear your search terms or select &ldquo;All areas&rdquo; to view
            the sample branch entries.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedArea("All areas");
            }}
            className="mt-5 rounded-sm bg-[var(--color-teal)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--color-teal-hover)]"
          >
            Reset Branch Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredBranches.map((branch) => (
            <article
              key={branch.id}
              className="rounded-sm border border-[var(--color-border-strong)] bg-white p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border)] pb-4">
                <div>
                  <span className="inline-block rounded-sm border border-[var(--color-brass)] bg-[var(--color-paper-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-navy)]">
                    {branch.statusLabel}
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-semibold text-[var(--color-navy)]">
                    {branch.name}
                  </h2>
                </div>
                <Building2
                  className="h-5 w-5 shrink-0 text-[var(--color-teal)]"
                  aria-hidden="true"
                />
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-[var(--color-navy)]">
                    Local Area
                  </dt>
                  <dd className="text-[var(--color-ink-muted)]">{branch.area}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-navy)]">
                    Address Information
                  </dt>
                  <dd className="text-[var(--color-ink-muted)]">
                    {branch.addressNote}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-navy)]">
                    Contact Details
                  </dt>
                  <dd className="text-[var(--color-ink-muted)]">
                    {branch.contactNote}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--color-navy)]">
                    Hours
                  </dt>
                  <dd className="text-[var(--color-ink-muted)]">
                    {branch.hoursNote}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-[var(--color-navy)]">
                  Illustrative Assistance Topics
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--color-ink-muted)]">
                  {branch.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Support Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[var(--color-border)] bg-[var(--color-paper-alt)]/55 p-6">
        <div>
          <h3 className="font-heading text-lg font-semibold text-[var(--color-navy)]">
            Preparing for a Branch Visit?
          </h3>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Review our Customer Support guide or prepare your Visit Checklist
            before speaking with a representative.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/support"
            className="rounded-sm bg-[var(--color-teal)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-teal-hover)]"
          >
            Customer Support
          </Link>
          <Link
            href="/visit-checklist"
            className="rounded-sm border border-[var(--color-border-strong)] bg-white px-4 py-2 text-sm font-medium text-[var(--color-navy)] hover:bg-[var(--color-paper)]"
          >
            Visit Checklist
          </Link>
        </div>
      </div>
    </div>
  );
}
