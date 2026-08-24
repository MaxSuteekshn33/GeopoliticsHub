import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { NewsExplorer } from "@/components/news/NewsExplorer";

export const metadata: Metadata = {
  title: "Geopolitics Today",
  description: "Category-filtered geopolitics and trade stories, each with Why It Matters, the India Angle, and links back to related dictionary terms.",
};

export default function NewsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Module 06"
        title="Geopolitics Today"
        description="Stories that connect current affairs back to the concepts behind them — every story links to the terms you need to understand it."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <NewsExplorer />
      </div>
    </div>
  );
}
