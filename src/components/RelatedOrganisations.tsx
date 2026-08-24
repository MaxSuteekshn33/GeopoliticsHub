import Link from "next/link";
import { getOrganisationBySlug } from "@/data/organisations";

export function RelatedOrganisations({ slugs, title = "Related Organisations" }: { slugs: string[]; title?: string }) {
  const resolved = slugs.map((s) => getOrganisationBySlug(s)).filter((o): o is NonNullable<typeof o> => Boolean(o));
  if (resolved.length === 0) return null;

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {resolved.map((o) => (
          <Link
            key={o.slug}
            href={`/organisations/${o.slug}`}
            className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-accent hover:text-accent"
          >
            {o.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
