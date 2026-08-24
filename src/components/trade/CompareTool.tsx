"use client";

import { useMemo, useState, type ReactNode } from "react";
import { tradeAgreements } from "@/data/tradeAgreements";
import { TradeAgreement } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";

export function CompareTool() {
  const [leftSlug, setLeftSlug] = useState(tradeAgreements[0]?.slug ?? "");
  const [rightSlug, setRightSlug] = useState(tradeAgreements[1]?.slug ?? "");

  const left = tradeAgreements.find((a) => a.slug === leftSlug);
  const right = tradeAgreements.find((a) => a.slug === rightSlug);

  const summary = useMemo(() => {
    if (!left || !right) return "";
    if (left.slug === right.slug) return "Pick two different agreements to compare.";

    const parts: string[] = [];
    parts.push(
      `${left.name} is a ${left.type.toLowerCase()} with ${left.partners.filter((p) => p !== "India").join(", ") || left.partners.join(", ")}, while ${right.name} is a ${right.type.toLowerCase()} with ${right.partners.filter((p) => p !== "India").join(", ") || right.partners.join(", ")}.`
    );
    if (left.status !== right.status) {
      parts.push(`${left.name} is ${left.status.toLowerCase()}, whereas ${right.name} is ${right.status.toLowerCase()}.`);
    } else {
      parts.push(`Both are currently ${left.status.toLowerCase()}.`);
    }
    const yearGap = Math.abs(left.year - right.year);
    if (yearGap > 0) {
      const earlier = left.year < right.year ? left : right;
      const later = left.year < right.year ? right : left;
      parts.push(`${earlier.name} was signed ${yearGap} year${yearGap === 1 ? "" : "s"} before ${later.name} (${earlier.year} vs ${later.year}).`);
    }
    const sharedSectors = left.keySectors.filter((s) => right.keySectors.includes(s));
    if (sharedSectors.length > 0) {
      parts.push(`Both cover overlapping sectors: ${sharedSectors.join(", ")}.`);
    } else {
      parts.push(`Their key sectors don't overlap — ${left.name} focuses on ${left.keySectors.join(", ")}, ${right.name} on ${right.keySectors.join(", ")}.`);
    }
    return parts.join(" ");
  }, [left, right]);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <AgreementPicker value={leftSlug} onChange={setLeftSlug} label="First agreement" />
        <AgreementPicker value={rightSlug} onChange={setRightSlug} label="Second agreement" />
      </div>

      {left && right && (
        <>
          <div className="mt-8 rounded-2xl border border-accent/30 bg-accent-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">Explain the difference</p>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">{summary}</p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <tbody>
                <CompareRow label="Name" a={left.name} b={right.name} />
                <CompareRow label="Type" a={left.type} b={right.type} />
                <CompareRow
                  label="Status"
                  a={<StatusBadge status={left.status} />}
                  b={<StatusBadge status={right.status} />}
                />
                <CompareRow label="Partners" a={left.partners.join(", ")} b={right.partners.join(", ")} />
                <CompareRow label="Year" a={String(left.year)} b={String(right.year)} />
                <CompareRow label="Implementation" a={left.implementation} b={right.implementation} />
                <CompareRow label="Key Sectors" a={left.keySectors.join(", ")} b={right.keySectors.join(", ")} />
                <CompareRow label="India Impact" a={left.indiaImpact} b={right.indiaImpact} />
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function AgreementPicker({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none focus:border-accent"
      >
        {tradeAgreements.map((a: TradeAgreement) => (
          <option key={a.slug} value={a.slug}>
            {a.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function CompareRow({ label, a, b }: { label: string; a: ReactNode; b: ReactNode }) {
  return (
    <tr className="border-b border-border last:border-0">
      <td className="w-32 shrink-0 border-r border-border bg-background/60 p-3 align-top text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </td>
      <td className="w-1/2 border-r border-border p-3 align-top text-foreground/85">{a}</td>
      <td className="w-1/2 p-3 align-top text-foreground/85">{b}</td>
    </tr>
  );
}
