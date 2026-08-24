import { NewsItem } from "@/lib/types";

// NOTE: These are hand-curated SAMPLE items illustrating the news→knowledge data
// model (see src/lib/types.ts NewsItem). They are intentionally written as durable,
// general storylines rather than dated breaking-news claims, since no live
// news API/RSS key is configured yet. Wire a real feed into this same shape
// (see README "Connecting a live news source") to replace this file.

export const news: NewsItem[] = [
  {
    slug: "india-eu-fta-talks-continue",
    headline: "India and the EU continue push to conclude long-pending trade deal",
    source: "Sample / illustrative",
    publishedAt: "2026-08",
    category: "Trade",
    countries: ["India", "European Union"],
    summary:
      "Negotiators from India and the EU continue rounds of talks aimed at concluding a comprehensive trade and investment agreement first launched in 2007 and relaunched in 2021, with the EU's carbon border tax and market access for autos and dairy among the toughest sticking points.",
    whyItMatters: [
      "The EU is one of India's largest trading partners collectively, so a concluded deal would be one of India's most consequential agreements",
      "The EU's Carbon Border Adjustment Mechanism (CBAM) could reshape costs for Indian exporters regardless of whether an FTA is signed",
      "Market access asks on automobiles and dairy touch politically sensitive Indian sectors",
    ],
    indiaAngle:
      "A concluded deal would widen market access for Indian textiles, pharmaceuticals and IT services, but India is negotiating carefully to protect its dairy and small-farmer sectors.",
    relatedTerms: ["fta", "tariff", "rules-of-origin", "european-union"],
    isSample: true,
  },
  {
    slug: "red-sea-shipping-disruption-trade-routes",
    headline: "Red Sea shipping disruptions keep pressure on global trade routes",
    source: "Sample / illustrative",
    publishedAt: "2026-08",
    category: "Trade",
    countries: ["Global", "Egypt", "Yemen"],
    summary:
      "Continued attacks and security concerns around the Bab-el-Mandeb chokepoint have kept a share of container shipping rerouted around the Cape of Good Hope, lengthening transit times and raising freight costs on Asia-Europe trade lanes.",
    whyItMatters: [
      "A large share of Asia-Europe container trade normally transits the Suez Canal via this chokepoint",
      "Rerouting around Africa adds 1-2 weeks of transit time and materially raises shipping costs",
      "Chokepoint disruptions illustrate how a narrow strip of water can ripple through global supply chains and inflation",
    ],
    indiaAngle:
      "Indian exporters shipping to Europe face longer transit times and higher freight costs, adding to the case for India's own alternative connectivity projects like IMEC.",
    relatedTerms: ["chokepoint", "maritime-security", "imec", "supply-chain-resilience"],
    isSample: true,
  },
  {
    slug: "china-plus-one-electronics-manufacturing",
    headline: "Electronics manufacturers continue diversifying assembly beyond China",
    source: "Sample / illustrative",
    publishedAt: "2026-07",
    category: "China",
    countries: ["India", "China", "Vietnam", "USA"],
    summary:
      "Global electronics brands continue to expand assembly operations in India and Vietnam alongside their existing China operations, a trend accelerated by tariff uncertainty, geopolitical risk and India's PLI incentive scheme.",
    whyItMatters: [
      "Reflects the broader 'China+1' shift reshaping global electronics supply chains",
      "PLI-linked incentives have made India a more competitive assembly destination than a decade ago",
      "Vietnam remains India's main competitor for this diversification-driven investment",
    ],
    indiaAngle:
      "India has captured a growing share of global smartphone assembly and exports as firms diversify, though it still needs to deepen its component supply chain to compete with Vietnam and China on cost.",
    relatedTerms: ["china-plus-one", "pli-scheme", "make-in-india", "supply-chain-resilience"],
    isSample: true,
  },
  {
    slug: "quad-supply-chain-critical-minerals",
    headline: "Quad partners deepen cooperation on critical minerals supply chains",
    source: "Sample / illustrative",
    publishedAt: "2026-07",
    category: "Indo-Pacific",
    countries: ["India", "USA", "Japan", "Australia"],
    summary:
      "The US, India, Japan and Australia continue working through Quad-linked initiatives to diversify critical-minerals processing and supply away from China's current dominance of global refining capacity.",
    whyItMatters: [
      "China controls a large majority of global processing capacity for several critical minerals used in EVs, batteries and defence electronics",
      "Diversifying critical-minerals supply chains is now treated as a national-security priority by all four Quad members",
      "Australia's mineral reserves make it a natural supply-side partner in this effort",
    ],
    indiaAngle:
      "India's ECTA-linked critical-minerals cooperation with Australia and its own semiconductor mission both connect to this broader Quad diversification push.",
    relatedTerms: ["critical-minerals", "quad", "india-australia-ecta", "national-semiconductor-mission"],
    isSample: true,
  },
  {
    slug: "opec-plus-output-policy-oil-prices",
    headline: "OPEC+ output decisions keep global oil markets in focus",
    source: "Sample / illustrative",
    publishedAt: "2026-08",
    category: "Energy",
    countries: ["Saudi Arabia", "Russia", "UAE"],
    summary:
      "OPEC+ members continue to calibrate production levels in response to global demand signals, with implications for oil-importing economies watching prices closely ahead of their next policy review.",
    whyItMatters: [
      "OPEC+ supply decisions are one of the single biggest swing factors in global oil prices",
      "Oil-price movements feed directly into inflation and currency pressure for large importers",
      "Russia's continued OPEC+ participation keeps sanctions-related energy dynamics in play",
    ],
    indiaAngle:
      "As one of the world's largest crude importers, India's import bill, inflation trajectory and currency are all sensitive to OPEC+ supply decisions.",
    relatedTerms: ["opec-plus", "energy-security", "chokepoint"],
    isSample: true,
  },
  {
    slug: "efta-tepa-investment-pledge-implementation",
    headline: "India and EFTA states move on implementing TEPA investment pledges",
    source: "Sample / illustrative",
    publishedAt: "2026-06",
    category: "Trade",
    countries: ["India", "Switzerland", "Norway"],
    summary:
      "Following the 2024 India-EFTA Trade and Economic Partnership Agreement, both sides continue work on translating the agreement's linked $100 billion, 15-year investment commitment into concrete projects.",
    whyItMatters: [
      "The investment-linked structure of TEPA is a novel template being watched for future Indian trade agreements",
      "Delivery on investment pledges will be the real test of whether the agreement's economic promise is realised",
    ],
    indiaAngle:
      "If realised, the pledged investment would be a significant boost to Indian manufacturing and pharmaceutical sectors, which are named priority areas under the deal.",
    relatedTerms: ["india-efta-tepa", "efta", "tepa"],
    isSample: true,
  },
  {
    slug: "de-dollarisation-brics-local-currency-trade",
    headline: "BRICS members continue discussions on local-currency trade settlement",
    source: "Sample / illustrative",
    publishedAt: "2026-07",
    category: "Global Economy",
    countries: ["India", "China", "Russia", "Brazil"],
    summary:
      "BRICS members continue exploring mechanisms for settling more bilateral trade in local currencies rather than the US dollar, though members' enthusiasm and objectives for this agenda diverge significantly.",
    whyItMatters: [
      "A meaningful shift away from dollar-dominated trade settlement would be a structural change in global finance",
      "India has been notably cautious, wary of a China-dominated alternative financial architecture",
      "The rupee's limited international convertibility is a practical constraint on India's own local-currency trade push",
    ],
    indiaAngle:
      "India has pursued rupee-settlement arrangements bilaterally (e.g. with Russia and some neighbours) while resisting a full BRICS common-currency framework championed more actively by China and Russia.",
    relatedTerms: ["brics", "de-dollarisation", "strategic-autonomy"],
    isSample: true,
  },
  {
    slug: "india-uk-ceta-ratification-progress",
    headline: "India-UK CETA implementation moves through ratification process",
    source: "Sample / illustrative",
    publishedAt: "2026-05",
    category: "Trade",
    countries: ["India", "United Kingdom"],
    summary:
      "Following the 2025 signing of the India-UK Comprehensive Economic and Trade Agreement, both governments continue the domestic ratification and phased tariff-implementation process.",
    whyItMatters: [
      "This is one of India's most significant trade agreements with a G7 economy to date",
      "Phased tariff reductions on autos and whisky were among the most politically sensitive negotiating points",
      "Services and professional-mobility provisions are a notable feature for India's IT sector",
    ],
    indiaAngle:
      "Indian textile, leather and pharmaceutical exporters stand to gain from improved UK market access once implementation is complete.",
    relatedTerms: ["india-uk-fta", "fta", "services-trade"],
    isSample: true,
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return news.find((n) => n.slug === slug);
}
