import type { CoverflowSlide } from "@/components/ui/coverflow-carousel";
import { countryGroups, getCountryBySlug } from "@/data/countries";
import { organisations } from "@/data/organisations";
import { initiatives } from "@/data/initiatives";
import { tradeAgreements } from "@/data/tradeAgreements";
import { news } from "@/data/news";
import { sdgs } from "@/data/sdgs";

// Verified Unsplash photos (checked to resolve as real images), one
// representative, location-specific shot per country/region. Everywhere
// else `src` is left unset — cards render a blank "photo coming soon"
// frame until real photography is dropped in per slide.
const UNSPLASH = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&h=1000&fit=crop&q=80&auto=format`;

const COUNTRY_PHOTOS: Record<string, string> = {
  pakistan: UNSPLASH("1603491656337-3b491147917c"), // Badshahi Mosque, Lahore
  china: UNSPLASH("1500297726361-1715d90aec00"), // Great Wall of China
  bangladesh: UNSPLASH("1638803512703-9bd638b8194d"), // Dhaka, Uttara cityscape
  nepal: UNSPLASH("1609772457544-98dbef8c35ff"), // Machapuchhre, Himalaya
  bhutan: UNSPLASH("1743402063949-ad3c824c2484"), // Tiger's Nest Monastery, Paro
  "sri-lanka": UNSPLASH("1748753778598-2e5c4244e90e"), // tea plantation hills
  myanmar: UNSPLASH("1605711217046-d3885ceb5fec"), // pagoda field, Bagan
  maldives: UNSPLASH("1753939223042-872934ffda15"), // overwater bungalows
  usa: UNSPLASH("1742943892627-f7e4ddf91224"), // NYC skyline at sunset
  japan: UNSPLASH("1509023464722-18d996393ca8"), // Mount Fuji at night
  australia: UNSPLASH("1523482580672-f109ba8cb9be"), // Sydney Opera House, morning
  "asean-relations": UNSPLASH("1749843990627-3cd919ef8aac"), // Singapore skyline, overcast
  "quad-relations": UNSPLASH("1522879943092-d2b0e4e1da17"), // aerial view of ocean
  uae: UNSPLASH("1753029111752-f12018752cd3"), // Dubai skyline, Burj Khalifa at night
  "saudi-arabia": UNSPLASH("1663900108404-a05e8bf82cda"), // Riyadh at night
  israel: UNSPLASH("1466175743059-5393a020726c"), // aerial view, Jerusalem
  iran: UNSPLASH("1648969834155-bd39793f791a"), // Milad Tower, Tehran
  "gcc-relations": UNSPLASH("1669815007479-494b3b51c2c3"), // Doha skyline at night
  "eu-relations": UNSPLASH("1608817576203-3c27ed168bd2"), // EU flag, Brussels
  uk: UNSPLASH("1772339014113-29414e7295b3"), // Big Ben, London
  france: UNSPLASH("1717737809416-6245f5036830"), // Eiffel Tower silhouette at sunset
  germany: UNSPLASH("1780375107678-1552b7682958"), // Brandenburg Gate, twilight
  russia: UNSPLASH("1536609143569-6d0fb61c6f8f"), // Red Square / Kremlin, Moscow
  africa: UNSPLASH("1754662104555-ba06003183f2"), // savanna sunset, silhouetted trees
  "latin-america": UNSPLASH("1749096142822-3a43852eb85e"), // Machu Picchu, Andes
  caribbean: UNSPLASH("1775053383040-43e9e0dd3818"), // turquoise water, white sand
  "pacific-islands": UNSPLASH("1730946450226-d15e3bca7877"), // aerial view, Yasawa, Fiji
};

export function countrySlide(slug: string): CoverflowSlide {
  const country = getCountryBySlug(slug)!;
  return {
    src: COUNTRY_PHOTOS[slug],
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
