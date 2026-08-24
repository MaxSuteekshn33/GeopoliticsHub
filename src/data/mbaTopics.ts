export type MbaMode = "GD Prep" | "PI Prep" | "Business Awareness";

export interface MbaTopic {
  slug: string;
  title: string;
  modes: MbaMode[];
  knowThese: string[];
  thirtySecond: string;
  sixtySecond: string;
  gdQuestion: string;
  piQuestion: string;
  numbersToRemember: string[];
  relatedTerms: string[];
}

export const mbaTopics: MbaTopic[] = [
  {
    slug: "india-uae-cepa-interview-ready",
    title: "India-UAE CEPA",
    modes: ["GD Prep", "PI Prep", "Business Awareness"],
    knowThese: [
      "CEPA stands for Comprehensive Economic Partnership Agreement — deeper than a plain FTA, covering services and investment too.",
      "Signed and implemented in 2022, negotiated in under 90 days — India's fastest major trade deal.",
      "Removes tariffs on over 90% of tariff lines by trade value.",
      "UAE is a gateway to West Asia and a partner in I2U2 and IMEC.",
      "Became the template for India's subsequent fast-tracked deals (Australia ECTA, EFTA TEPA).",
    ],
    thirtySecond:
      "India-UAE CEPA, signed in 2022, is a comprehensive trade deal that removed tariffs on over 90% of goods traded between the two countries and opened up services like IT and healthcare. It was negotiated in record time and became the template for India's post-RCEP trade strategy.",
    sixtySecond:
      "India-UAE CEPA is significant because it was India's first major trade deal after exiting RCEP in 2019, showing India could still move fast with a trusted partner. Beyond tariffs, it deepened services trade and investment flows, and the UAE relationship now extends into strategic areas — the I2U2 grouping with the US and Israel, and the India-Middle East-Europe Economic Corridor (IMEC) announced at the 2023 G20. For Indian businesses, it means cheaper input costs, better market access for textiles and gems & jewellery, and a foothold into wider West Asian markets via UAE's re-export hub role.",
    gdQuestion: "Are bilateral trade deals like CEPA better for India than joining large multilateral blocs like RCEP?",
    piQuestion: "Why did India sign a CEPA with the UAE so quickly after avoiding RCEP for years?",
    numbersToRemember: [
      "90%+ of tariff lines covered by duty elimination/reduction",
      "Negotiated and signed in under 90 days (2021-2022)",
      "In force since May 2022",
    ],
    relatedTerms: ["cepa", "india-uae-cepa", "i2u2", "imec"],
  },
  {
    slug: "china-plus-one-interview-ready",
    title: "China+1 Strategy & India's Manufacturing Push",
    modes: ["GD Prep", "PI Prep", "Business Awareness"],
    knowThese: [
      "China+1 means firms keep China operations but add a second manufacturing base to cut single-country risk.",
      "India competes mainly with Vietnam for this diversification investment.",
      "PLI (Production Linked Incentive) schemes are India's main policy tool to attract this shift.",
      "Electronics assembly (smartphones) is where India has made the most visible gains so far.",
      "India still needs to deepen its component supply chain to fully compete on cost with China.",
    ],
    thirtySecond:
      "China+1 is the corporate strategy of diversifying manufacturing beyond China to reduce risk, and India is one of the top beneficiaries alongside Vietnam. India has used PLI incentive schemes to attract electronics assembly investment, most visibly in smartphone manufacturing.",
    sixtySecond:
      "China+1 accelerated after COVID-19 exposed the risks of over-concentrated supply chains, and further after US-China tech tensions raised geopolitical risk. India has captured a growing share of global electronics assembly through PLI schemes, with firms like Apple's manufacturing partners scaling up local production. However, India's real test is moving beyond assembly to build a deeper component ecosystem — right now, a large share of high-value components are still imported, which limits how much value-add actually stays in India. Vietnam remains a strong competitor due to its existing supply-chain maturity and free-trade network (including CPTPP membership).",
    gdQuestion: "Can India really replace China as the world's factory, or is it just capturing overflow demand?",
    piQuestion: "What has India done policy-wise to attract China+1 investment, and where are the gaps?",
    numbersToRemember: [
      "PLI schemes launched in 2020 across electronics, pharma and other priority sectors",
      "India and Vietnam are the two most-cited China+1 destination markets",
      "A large and rising share of India's electronics exports now come from PLI-linked manufacturing",
    ],
    relatedTerms: ["china-plus-one", "pli-scheme", "make-in-india", "supply-chain-resilience"],
  },
  {
    slug: "strategic-autonomy-interview-ready",
    title: "India's Strategic Autonomy",
    modes: ["GD Prep", "PI Prep"],
    knowThese: [
      "Strategic autonomy means India avoids being locked into any single power bloc.",
      "It's the modern successor to India's Cold War-era 'non-alignment' policy.",
      "Best illustrated by India buying discounted Russian oil while deepening US/Quad defence ties simultaneously.",
      "It gives India flexibility, but critics argue it can also mean sitting on the fence on contentious global issues.",
      "It's the central concept behind almost every India foreign-policy question in GD/PI rounds.",
    ],
    thirtySecond:
      "Strategic autonomy is India's foreign-policy principle of maintaining freedom to engage all major powers on its own terms, without being locked into one bloc — for example, buying discounted Russian oil while deepening defence ties with the US through the Quad.",
    sixtySecond:
      "Strategic autonomy is the modern successor to India's Cold War 'non-alignment' policy, adapted for a multipolar world with more overlapping partnerships. It lets India hedge — engaging the US and Quad on Indo-Pacific security, Russia on defence supply and energy, and the Global South through platforms like the Voice of Global South Summit — without being forced to pick one camp. The tradeoff is that critics, especially in the West, sometimes see this as India avoiding clear positions on issues like the Russia-Ukraine war. For India, though, it's viewed as the most rational stance for a rising power still dependent on multiple partners for energy, defence hardware and trade.",
    gdQuestion: "Is India's strategic autonomy sustainable as US-China rivalry intensifies further?",
    piQuestion: "Give an example of India practising strategic autonomy in the last few years.",
    numbersToRemember: [
      "India sharply increased Russian crude oil imports after 2022 Western sanctions created a price discount",
      "India is a founding member of the Quad (since 2007, revived 2017)",
      "India hosted the Voice of Global South Summit in 2023, its own Global South-facing platform",
    ],
    relatedTerms: ["strategic-autonomy", "strategic-hedging", "multipolarity", "quad"],
  },
  {
    slug: "india-eu-fta-interview-ready",
    title: "India-EU Trade Negotiations",
    modes: ["GD Prep", "PI Prep", "Business Awareness"],
    knowThese: [
      "Talks first launched in 2007, went dormant, and were relaunched in 2021 — still not concluded.",
      "The EU is one of India's largest trading partners collectively.",
      "The EU's Carbon Border Adjustment Mechanism (CBAM) is a major sticking point beyond tariffs.",
      "India is protective of dairy and automobile sectors; the EU wants deeper market access there.",
      "A concluded deal would be one of India's most consequential trade agreements to date.",
    ],
    thirtySecond:
      "India and the EU have been negotiating a free trade agreement on and off since 2007, relaunched in 2021. Sticking points include the EU's carbon border tax and India's protection of its dairy and auto sectors, but a deal would significantly widen access for Indian textiles, pharma and IT services.",
    sixtySecond:
      "The India-EU FTA is one of the most closely watched trade negotiations because the EU, taken collectively, is among India's largest trading partners. Beyond the usual tariff negotiations, the talks are complicated by the EU's Carbon Border Adjustment Mechanism (CBAM), which will tax carbon-intensive imports regardless of whether a trade deal exists — meaning Indian exporters could face this cost either way. India is also cautious about opening its dairy sector (politically sensitive given millions of small farmers) and automobile sector to EU competition. If concluded, the deal would meaningfully expand access for Indian textiles, pharmaceuticals, leather and IT services into one of the world's largest consumer markets.",
    gdQuestion: "Should India accept EU demands on carbon and environmental standards to close the FTA faster?",
    piQuestion: "What is CBAM, and how does it affect India regardless of an EU FTA being signed?",
    numbersToRemember: [
      "Negotiations first launched in 2007, relaunched in 2021",
      "The EU is one of India's top trading partners as a bloc",
      "Dairy and automobiles are among India's most sensitive negotiating sectors",
    ],
    relatedTerms: ["fta", "india-eu-fta", "european-union"],
  },
];

export function getMbaTopicBySlug(slug: string): MbaTopic | undefined {
  return mbaTopics.find((t) => t.slug === slug);
}
