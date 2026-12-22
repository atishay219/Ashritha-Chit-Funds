import React from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { BranchesClient } from "@/components/BranchesClient";

export const metadata: Metadata = {
  title: "Branch Directory",
  description:
    "Fictional sample branch directory entries for Ashritha Chit Funds with area filtering and search.",
};

export default function BranchesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Directory Structure"
        title="Branch Directory (Sample Entries)"
        description="Explore the branch directory layout using two fictional sample entries. Official branch addresses and verified contact details are added only after corporate verification."
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner
          tone="draft"
          title="Fictional Sample Branch Entries"
          body="The two entries below are fictional sample placeholders demonstrating the branch directory layout. No real street addresses, phone numbers, or map locations have been invented."
        />

        <BranchesClient />
      </section>
    </div>
  );
}
