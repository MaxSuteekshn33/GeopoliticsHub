import type { CoverflowSlide } from "@/components/ui/coverflow-carousel";
import { getCountryBySlug } from "@/data/countries";
import { organisations } from "@/data/organisations";
import { initiatives } from "@/data/initiatives";
import { news } from "@/data/news";

const UNSPLASH = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=640&h=640&fit=crop&q=70&auto=format`;

function countrySlide(
  slug: string,
  img: string,
  alt: string,
): CoverflowSlide {
  const country = getCountryBySlug(slug)!;
  return {
    src: img,
    alt,
    title: country.name,
    subtitle: country.region,
    href: `/india/${country.slug}`,
    meta: [
      { label: "Key issue", value: country.keyIssues[0] },
      { label: "Agreements", value: String(country.relatedAgreements.length) },
    ],
  };
}

function orgSlide(slug: string, img: string, alt: string): CoverflowSlide {
  const org = organisations.find((o) => o.slug === slug)!;
  return {
    src: img,
    alt,
    title: org.name,
    subtitle: org.category,
    href: `/organisations/${org.slug}`,
    meta: [
      { label: "Founded", value: org.founded },
      { label: "Members", value: org.members },
    ],
  };
}

function initiativeSlide(
  slug: string,
  img: string,
  alt: string,
): CoverflowSlide {
  const initiative = initiatives.find((i) => i.slug === slug)!;
  return {
    src: img,
    alt,
    title: initiative.name,
    subtitle: initiative.category,
    href: `/initiatives/${initiative.slug}`,
    meta: [{ label: "Launched", value: initiative.launchYear }],
  };
}

function newsSlide(slug: string, img: string, alt: string): CoverflowSlide {
  const item = news.find((n) => n.slug === slug)!;
  return {
    src: img,
    alt,
    title: item.headline,
    subtitle: item.category,
    href: `/news#${item.slug}`,
    meta: [{ label: "Countries", value: item.countries.join(", ") }],
  };
}

export const homeHighlights: CoverflowSlide[] = [
  countrySlide(
    "usa",
    UNSPLASH("1496588152823-86ff7695e68f"),
    "New York City skyline at dusk",
  ),
  countrySlide(
    "china",
    UNSPLASH("1548919973-5cef591cdbc9"),
    "Shanghai skyline at night",
  ),
  orgSlide("quad", UNSPLASH("1451187580459-43490279c0fa"), "Earth from space"),
  countrySlide(
    "uae",
    UNSPLASH("1512453979798-5ea266f8880c"),
    "Dubai skyline at dusk",
  ),
  initiativeSlide(
    "pm-gati-shakti",
    UNSPLASH("1494412651409-8963ce7935a7"),
    "Shipping containers stacked at a port",
  ),
  countrySlide(
    "japan",
    UNSPLASH("1540959733332-eab4deabeeaf"),
    "Neon-lit street crossing in Tokyo at night",
  ),
  newsSlide(
    "red-sea-shipping-disruption-trade-routes",
    UNSPLASH("1774929105002-64492268fb47"),
    "Cargo ship docked at a harbour with cranes",
  ),
  orgSlide(
    "g20",
    UNSPLASH("1769740333462-9a63bfa914bc"),
    "Delegates around a conference table",
  ),
  countrySlide(
    "saudi-arabia",
    UNSPLASH("1685625762287-5d08e37d5292"),
    "Desert sand dunes",
  ),
  countrySlide(
    "russia",
    UNSPLASH("1749971496152-f82b5372c730"),
    "Moscow skyline with the Kremlin",
  ),
  countrySlide(
    "africa",
    UNSPLASH("1752328618157-368790ad24e8"),
    "Zebra standing in the African savanna",
  ),
  countrySlide(
    "iran",
    UNSPLASH("1759216373394-91146ca977c7"),
    "Aerial view of a busy container port",
  ),
];
