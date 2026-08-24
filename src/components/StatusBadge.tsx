import { AgreementStatus } from "@/lib/types";
import { cn } from "@/lib/cn";

const STATUS_STYLES: Record<AgreementStatus, { dot: string; text: string; bg: string; label: string }> = {
  "In Force": { dot: "bg-[var(--status-inforce)]", text: "text-[var(--status-inforce)]", bg: "bg-[var(--status-inforce-bg)]", label: "In Force" },
  Signed: { dot: "bg-[var(--status-signed)]", text: "text-[var(--status-signed)]", bg: "bg-[var(--status-signed-bg)]", label: "Signed" },
  "Under Negotiation": { dot: "bg-[var(--status-negotiation)]", text: "text-[var(--status-negotiation)]", bg: "bg-[var(--status-negotiation-bg)]", label: "Under Negotiation" },
  Proposed: { dot: "bg-[var(--status-proposed)]", text: "text-[var(--status-proposed)]", bg: "bg-[var(--status-proposed-bg)]", label: "Proposed" },
};

export function StatusBadge({ status, className }: { status: AgreementStatus; className?: string }) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        style.bg,
        style.text,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
      {style.label}
    </span>
  );
}
