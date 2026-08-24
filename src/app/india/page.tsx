import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CountriesExplorer } from "@/components/india/CountriesExplorer";

export const metadata: Metadata = {
  title: "India's World — Country Relations",
  description: "India's key bilateral and regional relationships, region by region — neighbourhood, Indo-Pacific, West Asia, Europe and the Global South.",
};

export default function IndiaPage() {
  return (
    <div>
      <PageHeader
        eyebrow="India in One Page"
        title="India's World, Region by Region"
        description="India's key relationships, grouped by region — what defines each relationship and the issues that shape it."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <CountriesExplorer />
      </div>
    </div>
  );
}
