import Link from "next/link";
import { getInitiativeBySlug } from "@/data/initiatives";

export function RelatedInitiatives({ slugs, title = "Related Initiatives" }: { slugs: string[]; title?: string }) {
  const resolved = slugs.map((s) => getInitiativeBySlug(s)).filter((i): i is NonNullable<typeof i> => Boolean(i));
  if (resolved.length === 0) return null;

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {resolved.map((i) => (
          <Link
            key={i.slug}
            href={`/initiatives/${i.slug}`}
            className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-accent hover:text-accent"
          >
            {i.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
