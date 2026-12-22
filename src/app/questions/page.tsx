import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuestionsClient } from "@/components/QuestionsClient";

export const metadata: Metadata = {
  title: "Questions & Glossary",
  description:
    "Searchable FAQs across eight categories, expandable answers, financial terminology glossary, and Visit Checklist integration.",
};

export default function QuestionsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Knowledge Centre"
        title="Questions & Terminology Glossary"
        description="Browse categorised answers about chit fund concepts, add questions to your personal Visit Checklist, and look up key financial terms."
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <QuestionsClient />
      </section>
    </div>
  );
}
