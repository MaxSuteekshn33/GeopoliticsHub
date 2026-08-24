import Link from "next/link";
import { getTermBySlug } from "@/data/terms";

export function RelatedTerms({ slugs, title = "Related Terms" }: { slugs: string[]; title?: string }) {
  const resolved = slugs.map((s) => getTermBySlug(s)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  if (resolved.length === 0) return null;

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {resolved.map((t) => (
          <Link
            key={t.slug}
            href={`/learn/${t.slug}`}
            className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-accent hover:text-accent"
          >
            {t.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
