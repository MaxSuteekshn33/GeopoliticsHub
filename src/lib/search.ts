import { terms } from "@/data/terms";
import { tradeAgreements } from "@/data/tradeAgreements";
import { organisations } from "@/data/organisations";
import { initiatives } from "@/data/initiatives";
import { sdgs } from "@/data/sdgs";
import { countryGroups } from "@/data/countries";

export type SearchResultType = "Term" | "Trade Agreement" | "Organisation" | "Initiative" | "SDG" | "Country";

export interface SearchResult {
  type: SearchResultType;
  slug: string;
  href: string;
  title: string;
  subtitle: string;
}

function buildIndex(): SearchResult[] {
  const index: SearchResult[] = [];

  for (const t of terms) {
    index.push({
      type: "Term",
      slug: t.slug,
      href: `/learn/${t.slug}`,
      title: t.name,
      subtitle: t.oneLine,
    });
  }
  for (const a of tradeAgreements) {
    index.push({
      type: "Trade Agreement",
      slug: a.slug,
      href: `/trade/${a.slug}`,
      title: a.name,
      subtitle: `${a.type} · ${a.partners.join(", ")} · ${a.status}`,
    });
  }
  for (const o of organisations) {
    index.push({
      type: "Organisation",
      slug: o.slug,
      href: `/organisations/${o.slug}`,
      title: o.name,
      subtitle: o.fullForm,
    });
  }
  for (const i of initiatives) {
    index.push({
      type: "Initiative",
      slug: i.slug,
      href: `/initiatives/${i.slug}`,
      title: i.name,
      subtitle: i.objective,
    });
  }
  for (const s of sdgs) {
    index.push({
      type: "SDG",
      slug: String(s.number),
      href: `/sdgs#sdg-${s.number}`,
      title: `SDG ${s.number}: ${s.name}`,
      subtitle: s.simpleExplanation,
    });
  }
  for (const g of countryGroups) {
    for (const c of g.countries) {
      index.push({
        type: "Country",
        slug: c.slug,
        href: `/india/${c.slug}`,
        title: c.name,
        subtitle: c.indiaRelationship,
      });
    }
  }

  return index;
}

export const searchIndex: SearchResult[] = buildIndex();

export function search(query: string, limit = 20): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const scored = searchIndex
    .map((item) => {
      const title = item.title.toLowerCase();
      const subtitle = item.subtitle.toLowerCase();
      let score = -1;
      if (title === q) score = 100;
      else if (title.startsWith(q)) score = 80;
      else if (title.includes(q)) score = 60;
      else if (subtitle.includes(q)) score = 30;
      return { item, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.item);

  return scored;
}
