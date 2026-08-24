import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SearchResults } from "@/components/search/SearchResults";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across the geopolitics dictionary, trade agreements, organisations, initiatives and SDGs.",
};

export default function SearchPage() {
  return (
    <div>
      <PageHeader eyebrow="Search" title="Search GeopoliticsHub" />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
          <SearchResults />
        </Suspense>
      </div>
    </div>
  );
}
