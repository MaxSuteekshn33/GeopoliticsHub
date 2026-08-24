import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TermsExplorer } from "@/components/learn/TermsExplorer";

export const metadata: Metadata = {
  title: "Geopolitics Dictionary",
  description: "A searchable, filterable dictionary of trade, geopolitics, diplomacy, security and development terms — with India context for every entry.",
};

export default function LearnPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Module 01"
        title="Geopolitics Dictionary"
        description="Learn the terminology frequently used in international affairs — each term includes a one-line MBA-ready explanation, why it matters, and the India angle."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
          <TermsExplorer />
        </Suspense>
      </div>
    </div>
  );
}
