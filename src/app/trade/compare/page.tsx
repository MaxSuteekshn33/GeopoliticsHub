import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CompareTool } from "@/components/trade/CompareTool";

export const metadata: Metadata = {
  title: "Compare Trade Agreements",
  description: "Side-by-side comparison of any two Indian trade agreements, with a plain-language summary of the key differences.",
};

export default function ComparePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Trade Map"
        title="Compare Two Agreements"
        description="Pick any two agreements to see them side by side, plus a plain-language summary of how they differ."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <CompareTool />
      </div>
    </div>
  );
}
