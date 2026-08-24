import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { MbaModeExplorer } from "@/components/mba/MbaModeExplorer";

export const metadata: Metadata = {
  title: "MBA Mode",
  description: "GD Prep, PI Prep and Business Awareness — fully worked Interview Ready topic cards with 30s/60s answers, GD and PI questions, and key numbers.",
};

export default function MbaModePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Module 07"
        title="MBA Mode"
        description="Interview-ready topic cards built for GD, PI and Business Awareness rounds — each with a 30-second answer, a 60-second answer, likely questions, and the numbers to remember."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <MbaModeExplorer />
      </div>
    </div>
  );
}
