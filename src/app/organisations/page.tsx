import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { OrganisationsExplorer } from "@/components/organisations/OrganisationsExplorer";

export const metadata: Metadata = {
  title: "Who's Who — International Organisations",
  description: "International institutions, political and strategic groups, economic blocs, and energy organisations — with India's relationship to each.",
};

export default function OrganisationsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Module 03"
        title="Who's Who"
        description="The institutions and groupings that shape international affairs, grouped by type — each profile covers India's relationship and current relevance."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <OrganisationsExplorer />
      </div>
    </div>
  );
}
