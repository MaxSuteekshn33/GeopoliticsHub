import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { InitiativesExplorer } from "@/components/initiatives/InitiativesExplorer";

export const metadata: Metadata = {
  title: "India's Geopolitical Toolkit",
  description: "India's connectivity, strategic, and economic initiatives — from PM Gati Shakti to Viksit Bharat @2047.",
};

export default function InitiativesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Module 04"
        title="India's Geopolitical Toolkit"
        description="The programmes and strategic initiatives India uses to project economic and diplomatic influence, grouped by focus area."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <InitiativesExplorer />
      </div>
    </div>
  );
}
