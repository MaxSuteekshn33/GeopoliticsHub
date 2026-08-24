import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TradeExplorer } from "@/components/trade/TradeExplorer";

export const metadata: Metadata = {
  title: "India's Trade Map",
  description: "Filterable index of India's free trade agreements, PTAs, and economic partnerships — status, key sectors, and strategic importance for every deal.",
};

export default function TradePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Module 02"
        title="India's Trade Map"
        description="Every major trade agreement India has signed, is negotiating, or has proposed — filter by type and status, then open a profile for the India Impact and Key Sectors breakdown."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
          <TradeExplorer />
        </Suspense>
      </div>
    </div>
  );
}
