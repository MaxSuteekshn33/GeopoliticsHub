import type { CoverflowSlide } from "@/components/ui/coverflow-carousel";
import { countryGroups, getCountryBySlug } from "@/data/countries";
import { organisations } from "@/data/organisations";
import { initiatives } from "@/data/initiatives";
import { tradeAgreements } from "@/data/tradeAgreements";
import { news } from "@/data/news";
import { sdgs } from "@/data/sdgs";

// `src` is left unset everywhere below — cards render a blank "photo coming
// soon" frame until real photography is dropped in per slide.

export function countrySlide(slug: string): CoverflowSlide {
  const country = getCountryBySlug(slug)!;
  return {
    alt: country.name,
    title: country.name,
    subtitle: country.region,
    href: `/india/${country.slug}`,
    meta: [
      { label: "Key issue", value: country.keyIssues[0] },
      { label: "Agreements", value: String(country.relatedAgreements.length) },
    ],
  };
}

export function orgSlide(slug: string): CoverflowSlide {
  const org = organisations.find((o) => o.slug === slug)!;
  return {
    alt: org.name,
    title: org.name,
    subtitle: org.category,
    href: `/organisations/${org.slug}`,
    meta: [
      { label: "Founded", value: org.founded },
      { label: "Members", value: org.members },
    ],
  };
}

export function initiativeSlide(slug: string): CoverflowSlide {
  const initiative = initiatives.find((i) => i.slug === slug)!;
  return {
    alt: initiative.name,
    title: initiative.name,
    subtitle: initiative.category,
    href: `/initiatives/${initiative.slug}`,
    meta: [{ label: "Launched", value: initiative.launchYear }],
  };
}

export function agreementSlide(slug: string): CoverflowSlide {
  const agreement = tradeAgreements.find((a) => a.slug === slug)!;
  return {
    alt: agreement.name,
    title: agreement.name,
    subtitle: agreement.type,
    href: `/trade/${agreement.slug}`,
    meta: [
      { label: "Status", value: agreement.status },
      { label: "Year", value: String(agreement.year) },
    ],
  };
}

export function newsSlide(slug: string): CoverflowSlide {
  const item = news.find((n) => n.slug === slug)!;
  return {
    alt: item.headline,
    title: item.headline,
    subtitle: item.category,
    href: `/news#${item.slug}`,
    meta: [{ label: "Countries", value: item.countries.join(", ") }],
  };
}

export function sdgSlide(number: number): CoverflowSlide {
  const goal = sdgs.find((s) => s.number === number)!;
  return {
    alt: goal.name,
    title: `${goal.number}. ${goal.name}`,
    subtitle: `${goal.keyTargets.length} key targets`,
    href: `/sdgs#sdg-${goal.number}`,
    meta: [{ label: "India relevance", value: goal.relatedInitiatives.length > 0 ? "Direct initiatives" : "Policy-linked" }],
  };
}

export function allCountrySlides(): CoverflowSlide[] {
  return countryGroups.flatMap((g) => g.countries.map((c) => countrySlide(c.slug)));
}

export function allOrgSlides(): CoverflowSlide[] {
  return organisations.map((o) => orgSlide(o.slug));
}

export function allInitiativeSlides(): CoverflowSlide[] {
  return initiatives.map((i) => initiativeSlide(i.slug));
}

export function allAgreementSlides(): CoverflowSlide[] {
  return tradeAgreements.map((a) => agreementSlide(a.slug));
}

export function allNewsSlides(): CoverflowSlide[] {
  return news.map((n) => newsSlide(n.slug));
}

export function allSdgSlides(): CoverflowSlide[] {
  return sdgs.map((s) => sdgSlide(s.number));
}
