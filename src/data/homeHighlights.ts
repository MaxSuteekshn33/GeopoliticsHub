import type { CoverflowSlide } from "@/components/ui/coverflow-carousel";
import { countrySlide, orgSlide, initiativeSlide, newsSlide } from "@/lib/cardSlides";

export const homeHighlights: CoverflowSlide[] = [
  countrySlide("usa"),
  countrySlide("china"),
  orgSlide("quad"),
  countrySlide("uae"),
  initiativeSlide("pm-gati-shakti"),
  countrySlide("japan"),
  newsSlide("red-sea-shipping-disruption-trade-routes"),
  orgSlide("g20"),
  countrySlide("saudi-arabia"),
  countrySlide("russia"),
  countrySlide("africa"),
  countrySlide("iran"),
];
