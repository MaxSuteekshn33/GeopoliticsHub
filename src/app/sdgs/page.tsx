import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SdgHub } from "@/components/sdgs/SdgHub";

export const metadata: Metadata = {
  title: "Sustainable Development Goals",
  description: "All 17 UN Sustainable Development Goals, with key targets and India's relevance to each.",
};

export default function SdgsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Module 05"
        title="Sustainable Development Goals"
        description="All 17 SDGs — expand any goal for its key targets and India's relevance."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <SdgHub />
      </div>
    </div>
  );
}
