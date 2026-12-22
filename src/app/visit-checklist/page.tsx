import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { VisitChecklistClient } from "@/components/VisitChecklistClient";

export const metadata: Metadata = {
  title: "Customer Visit Checklist",
  description:
    "Prepare for a branch discussion by selecting, adding, copying, and printing questions—stored locally on your device.",
};

export default function VisitChecklistPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Customer Preparation"
        title="Customer Visit Checklist"
        description="Select questions from our predefined list or add items from the FAQ Knowledge Centre, then copy or print your checklist for reference."
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <VisitChecklistClient />
      </section>
    </div>
  );
}
