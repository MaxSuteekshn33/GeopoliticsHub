import { TradeAgreement } from "@/lib/types";

const LAST_UPDATED = "2026-08-23";

export const tradeAgreements: TradeAgreement[] = [
  {
    slug: "india-sri-lanka-fta",
    name: "India-Sri Lanka FTA",
    type: "FTA",
    partners: ["India", "Sri Lanka"],
    year: 1998,
    implementation: "In force since March 2000",
    status: "In Force",
    keyFeatures: [
      "One of India's earliest bilateral FTAs, predating most of its trade-agreement network",
      "Phased tariff elimination on a large share of tariff lines",
      "Negative lists retained for sensitive items on both sides",
    ],
    keySectors: ["Tea", "Textiles", "Rubber products", "Vegetable oils"],
    strategicImportance:
      "Anchors India's economic relationship with a close maritime neighbour situated on key Indian Ocean shipping lanes.",
    indiaImpact:
      "Boosted India's exports to Sri Lanka significantly, though the relationship has periodically been strained by non-tariff frictions and Sri Lanka's economic crises.",
    relatedTerms: ["fta", "sphere-of-influence"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-nepal-treaty-of-trade",
    name: "India-Nepal Treaty of Trade",
    type: "Regional Agreement",
    partners: ["India", "Nepal"],
    year: 1996,
    implementation: "Periodically renewed; current framework in force",
    status: "In Force",
    keyFeatures: [
      "Duty-free access for most Nepalese primary products and many manufactured goods into India",
      "Transit rights for landlocked Nepal through Indian territory to access seaports",
      "Renewed and renegotiated periodically rather than a one-time FTA",
    ],
    keySectors: ["Agriculture", "Hydropower", "Consumer goods"],
    strategicImportance:
      "Nepal's trade and transit dependence on India is one of the most consequential neighbourhood economic relationships India manages.",
    indiaImpact:
      "Central to India's 'Neighbourhood First' policy; also a source of friction whenever Nepal seeks to diversify transit options via China.",
    relatedTerms: ["neighbourhood-first", "buffer-state", "sphere-of-influence"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-bhutan-trade-agreement",
    name: "India-Bhutan Agreement on Trade, Commerce and Transit",
    type: "Regional Agreement",
    partners: ["India", "Bhutan"],
    year: 1972,
    implementation: "Renewed periodically; current renewal in force",
    status: "In Force",
    keyFeatures: [
      "Free trade regime between the two countries with duty-free market access",
      "India provides transit facilities for Bhutan's third-country trade",
      "Underpins deep economic and hydropower cooperation",
    ],
    keySectors: ["Hydropower", "Agriculture", "Tourism-linked trade"],
    strategicImportance:
      "Bhutan is India's closest strategic partner in the Himalayas and a critical buffer against Chinese influence near the Doklam plateau.",
    indiaImpact:
      "India is by far Bhutan's largest trade and investment partner, especially through cross-border hydropower projects that supply electricity to the Indian grid.",
    relatedTerms: ["buffer-state", "neighbourhood-first"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-thailand-fta-early-harvest",
    name: "India-Thailand Early Harvest Scheme",
    type: "PTA",
    partners: ["India", "Thailand"],
    year: 2004,
    implementation: "In force since 2004; full FTA negotiations remain incomplete",
    status: "In Force",
    keyFeatures: [
      "Tariff elimination on a limited early-harvest list of goods, ahead of a broader FTA that was never fully concluded",
      "Covers items such as fruits, gems, auto parts and electronics on the agreed list",
    ],
    keySectors: ["Auto components", "Gems and jewellery", "Electronics"],
    strategicImportance:
      "A building block of India's Act East Policy and its economic engagement with ASEAN via Thailand.",
    indiaImpact:
      "Limited in scope since the comprehensive FTA talks stalled; overshadowed in practice by the broader India-ASEAN FTA.",
    relatedTerms: ["pta", "act-east-policy", "india-asean-fta"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-singapore-ceca",
    name: "India-Singapore CECA",
    type: "CECA",
    partners: ["India", "Singapore"],
    year: 2005,
    implementation: "In force since August 2005; periodically reviewed and upgraded",
    status: "In Force",
    keyFeatures: [
      "One of India's first comprehensive economic agreements, covering goods, services and investment",
      "Includes provisions for double-taxation avoidance and easier movement of professionals",
      "Reviewed and upgraded multiple times since signing",
    ],
    tariffCoverage: "Duty elimination on the substantial majority of tariff lines",
    keySectors: ["Financial services", "IT services", "Pharmaceuticals", "Investment"],
    strategicImportance:
      "Singapore is India's gateway to ASEAN capital and a key financial/logistics hub for Indian businesses expanding into Southeast Asia.",
    indiaImpact:
      "Singapore is consistently among India's top sources of FDI, much of it channelled through Singapore-based investment structures.",
    relatedTerms: ["ceca", "cepa", "act-east-policy"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-asean-fta",
    name: "India-ASEAN Trade in Goods Agreement",
    type: "FTA",
    partners: ["India", "ASEAN (10 members)"],
    year: 2009,
    implementation: "In force since January 2010; services/investment agreements followed in 2014",
    status: "In Force",
    keyFeatures: [
      "Phased tariff elimination across a large share of traded goods with ASEAN as a bloc",
      "Separate agreements later added for trade in services and investment",
      "India undertook a review of the goods agreement from 2019 onward over rules-of-origin and deficit concerns",
    ],
    keySectors: ["Palm oil", "Electronics", "Chemicals", "Textiles"],
    strategicImportance:
      "The economic backbone of India's Act East Policy and its bid for deeper integration with Southeast Asia.",
    indiaImpact:
      "India's trade deficit with ASEAN widened after the FTA, prompting India's ongoing review of the agreement's terms and its 2019 decision to stay out of RCEP.",
    relatedTerms: ["fta", "act-east-policy", "rules-of-origin", "asean"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-south-korea-cepa",
    name: "India-South Korea CEPA",
    type: "CEPA",
    partners: ["India", "South Korea"],
    year: 2009,
    implementation: "In force since January 2010; upgrade negotiations ongoing",
    status: "In Force",
    keyFeatures: [
      "Covers goods, services and investment between the two economies",
      "Both sides have been negotiating an upgrade to address India's persistent trade deficit and deepen coverage",
    ],
    keySectors: ["Electronics", "Automobiles", "Steel", "Shipbuilding"],
    strategicImportance:
      "South Korea is a key Indo-Pacific technology and manufacturing partner as India pursues electronics and semiconductor supply-chain diversification.",
    indiaImpact:
      "India runs a persistent trade deficit with South Korea, making the CEPA upgrade talks a recurring point of negotiation.",
    relatedTerms: ["cepa", "china-plus-one", "supply-chain-resilience"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-japan-cepa",
    name: "India-Japan CEPA",
    type: "CEPA",
    partners: ["India", "Japan"],
    year: 2011,
    implementation: "In force since August 2011",
    status: "In Force",
    keyFeatures: [
      "Broad tariff elimination across goods alongside services and investment liberalisation",
      "Complements the wider India-Japan Special Strategic and Global Partnership",
    ],
    keySectors: ["Automobiles", "Electronics", "Steel", "Infrastructure equipment"],
    strategicImportance:
      "Japan is one of India's closest Indo-Pacific strategic partners, co-financing major infrastructure like the Mumbai-Ahmedabad bullet train.",
    indiaImpact:
      "Japan is a major source of concessional infrastructure financing and FDI for India, alongside deepening defence and technology cooperation.",
    relatedTerms: ["cepa", "quad", "indo-pacific"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-malaysia-cepa",
    name: "India-Malaysia CECA",
    type: "CECA",
    partners: ["India", "Malaysia"],
    year: 2011,
    implementation: "In force since July 2011",
    status: "In Force",
    keyFeatures: [
      "Goes beyond the India-ASEAN FTA with deeper bilateral commitments on goods, services and investment",
      "Palm oil trade has been a recurring flashpoint despite the agreement",
    ],
    keySectors: ["Palm oil", "Petroleum products", "Electronics"],
    strategicImportance: "A key bilateral pillar within India's broader ASEAN and Act East engagement.",
    indiaImpact:
      "Diplomatic friction over Malaysia's commentary on Indian domestic issues has periodically spilled into trade tensions, including palm oil import curbs.",
    relatedTerms: ["ceca", "india-asean-fta", "act-east-policy"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-australia-ecta",
    name: "India-Australia ECTA",
    type: "ECTA",
    partners: ["India", "Australia"],
    year: 2022,
    implementation: "In force since December 2022; broader CECA under negotiation",
    status: "In Force",
    keyFeatures: [
      "Economic Cooperation and Trade Agreement — an interim deal ahead of a fuller Comprehensive Economic Cooperation Agreement (CECA)",
      "Zero-duty access for a large share of Indian exports including textiles and gems & jewellery",
      "Easier mobility provisions for Indian students and professionals",
    ],
    tariffCoverage: "Duty-free access for over 95% of Australian tariff lines on Indian goods (by value)",
    keySectors: ["Textiles", "Gems and jewellery", "Pharmaceuticals", "Critical minerals"],
    strategicImportance:
      "Deepens Quad-partner economic ties and gives India a foothold in Australia's critical-minerals supply chains.",
    indiaImpact:
      "A significant early win for India's post-RCEP trade strategy, showing it can conclude deals with a trusted Indo-Pacific partner without RCEP-style depth concerns.",
    relatedTerms: ["ceca", "quad", "critical-minerals", "indo-pacific"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-uae-cepa",
    name: "India-UAE CEPA",
    type: "CEPA",
    partners: ["India", "United Arab Emirates"],
    year: 2022,
    implementation: "In force since May 2022",
    status: "In Force",
    keyFeatures: [
      "India's first major CEPA concluded post-RCEP exit, negotiated and signed in under 90 days",
      "Near-total tariff elimination on goods trade over a phased period",
      "Strong provisions on services trade, including IT, healthcare and education",
    ],
    tariffCoverage: "Tariff elimination/reduction on over 90% of tariff lines by trade value",
    keySectors: ["Textiles", "Gems and jewellery", "Pharmaceuticals", "Petrochemicals", "IT services"],
    strategicImportance:
      "UAE is a key node in India's West Asia strategy, the I2U2 grouping, and the India-Middle East-Europe Economic Corridor (IMEC).",
    indiaImpact:
      "Indian exports to the UAE rose notably post-CEPA; the deal is widely cited as the template for India's subsequent fast-tracked agreements.",
    relatedTerms: ["cepa", "i2u2", "imec", "energy-security"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-mauritius-cecpa",
    name: "India-Mauritius CECPA",
    type: "CECPA",
    partners: ["India", "Mauritius"],
    year: 2021,
    implementation: "In force since April 2021",
    status: "In Force",
    keyFeatures: [
      "Comprehensive Economic Cooperation and Partnership Agreement — India's first trade agreement with an African nation",
      "Preferential access for Indian goods across a wide tariff-line list",
      "Services and investment cooperation provisions included",
    ],
    keySectors: ["Textiles", "Agricultural products", "Pharmaceuticals"],
    strategicImportance:
      "Mauritius is a strategically located Indian Ocean partner and a long-standing financial-investment conduit into India.",
    indiaImpact:
      "Symbolically important as India's opening trade agreement with Africa, supporting its Indian Ocean and Africa outreach strategy.",
    relatedTerms: ["cecpa", "maritime-security", "sagar"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-efta-tepa",
    name: "India-EFTA TEPA",
    type: "TEPA",
    partners: ["India", "Iceland", "Liechtenstein", "Norway", "Switzerland"],
    year: 2024,
    implementation: "Signed March 2024; implementation process under way",
    status: "Signed",
    keyFeatures: [
      "Trade and Economic Partnership Agreement with the European Free Trade Association bloc",
      "EFTA committed to a $100 billion investment target in India over 15 years, linked to the agreement",
      "Covers goods, services, investment promotion and intellectual property",
    ],
    keySectors: ["Pharmaceuticals", "Machinery", "Chemicals", "Investment"],
    strategicImportance:
      "A rare investment-linked trade deal structure, and a stepping stone toward India's broader European trade engagement including the EU FTA talks.",
    indiaImpact:
      "The investment-commitment structure is being watched as a possible template for other India trade negotiations.",
    relatedTerms: ["tepa", "efta", "fta"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-safta",
    name: "South Asian Free Trade Area (SAFTA)",
    type: "FTA",
    partners: ["India", "Pakistan", "Bangladesh", "Sri Lanka", "Nepal", "Bhutan", "Maldives", "Afghanistan"],
    year: 2004,
    implementation: "In force since January 2006",
    status: "In Force",
    keyFeatures: [
      "SAARC's regional tariff-reduction framework among South Asian states",
      "Extensive sensitive/negative lists limit its real-world tariff coverage",
      "Effectively stalled in practice by India-Pakistan tensions and SAARC's broader dysfunction",
    ],
    keySectors: ["Agriculture", "Textiles", "Light manufacturing"],
    strategicImportance:
      "Intended as South Asia's regional integration framework, but intra-SAARC trade remains among the lowest of any region worldwide.",
    indiaImpact:
      "India trades far more with individual South Asian neighbours bilaterally than through SAFTA itself, reflecting SAARC's limited functionality.",
    relatedTerms: ["fta", "saarc", "sphere-of-influence"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-mercosur-pta",
    name: "India-MERCOSUR PTA",
    type: "PTA",
    partners: ["India", "Brazil", "Argentina", "Uruguay", "Paraguay"],
    year: 2004,
    implementation: "In force since June 2009",
    status: "In Force",
    keyFeatures: [
      "Limited preferential tariff concessions on a fixed list of products, not a comprehensive FTA",
      "India has periodically explored expanding the list's scope, without a full agreement yet",
    ],
    keySectors: ["Agricultural commodities", "Chemicals", "Auto components"],
    strategicImportance:
      "India's main institutionalised trade link with Latin America's largest economic bloc.",
    indiaImpact:
      "Trade volumes remain modest relative to India's overall trade; seen as a foundation for deeper India-Latin America engagement rather than an endpoint.",
    relatedTerms: ["pta", "global-south"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-chile-pta",
    name: "India-Chile PTA",
    type: "PTA",
    partners: ["India", "Chile"],
    year: 2006,
    implementation: "In force since August 2007; expanded in 2017",
    status: "In Force",
    keyFeatures: [
      "Preferential tariff concessions on a negotiated list of products",
      "Expanded in 2017 to cover additional tariff lines beyond the original agreement",
    ],
    keySectors: ["Copper and minerals", "Pharmaceuticals", "Auto components"],
    strategicImportance:
      "Gives India a preferential foothold in a mineral-rich Latin American economy relevant to critical-minerals diversification.",
    indiaImpact:
      "A modest but steadily expanded agreement supporting India's broader Latin America and critical-minerals sourcing strategy.",
    relatedTerms: ["pta", "critical-minerals"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-uk-fta",
    name: "India-UK Comprehensive Economic and Trade Agreement (CETA)",
    type: "FTA",
    partners: ["India", "United Kingdom"],
    year: 2025,
    implementation: "Signed 2025; ratification and phased implementation in progress",
    status: "Signed",
    keyFeatures: [
      "Concluded after multiple rounds of negotiation spanning several years",
      "Covers tariff elimination on the large majority of goods trade alongside services and mobility provisions",
      "Whisky and automobile tariff phase-downs were among the most closely watched negotiating points",
    ],
    keySectors: ["Textiles", "Whisky and spirits", "Automobiles", "IT and professional services"],
    strategicImportance:
      "One of India's most significant trade agreements with a G7 economy, alongside a parallel bilateral investment treaty track.",
    indiaImpact:
      "Expected to boost Indian textile, leather and pharmaceutical exports while giving UK firms improved access to India's services and automobile markets.",
    relatedTerms: ["fta", "services-trade"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-eu-fta",
    name: "India-EU Trade and Investment Agreement",
    type: "FTA",
    partners: ["India", "European Union"],
    year: 2007,
    implementation: "Under negotiation since 2007 (relaunched 2021); not yet concluded",
    status: "Under Negotiation",
    keyFeatures: [
      "Long-running talks covering trade in goods and services, investment protection, and government procurement",
      "Relaunched in 2021 after being dormant for several years",
      "EU's carbon border tax (CBAM) and data-related standards are among the harder sticking points",
    ],
    keySectors: ["Automobiles", "Wine and spirits", "Pharmaceuticals", "Dairy", "IT services"],
    strategicImportance:
      "The EU is one of India's largest trading partners collectively; a concluded deal would be among India's most consequential agreements to date.",
    indiaImpact:
      "Would significantly widen market access for Indian textiles, pharmaceuticals and services, but sensitive sectors like dairy and autos remain contentious for India.",
    relatedTerms: ["fta", "european-union", "cbam"],
    lastUpdated: LAST_UPDATED,
  },
  {
    slug: "india-gcc-fta",
    name: "India-GCC FTA",
    type: "FTA",
    partners: ["India", "Saudi Arabia", "UAE", "Qatar", "Kuwait", "Bahrain", "Oman"],
    year: 2004,
    implementation: "Under negotiation; talks relaunched in recent years",
    status: "Under Negotiation",
    keyFeatures: [
      "Would extend a GCC-wide trade framework beyond India's existing bilateral deal with the UAE",
      "Energy security and labour-mobility provisions are central to the talks",
    ],
    keySectors: ["Energy", "Petrochemicals", "Labour-intensive manufacturing"],
    strategicImportance:
      "The GCC supplies a large share of India's crude oil and hosts millions of Indian workers, making this one of India's most economically consequential potential deals.",
    indiaImpact:
      "Could formalise and expand on the gains already seen from the India-UAE CEPA across the wider Gulf region.",
    relatedTerms: ["gulf-cooperation-council", "energy-security"],
    lastUpdated: LAST_UPDATED,
  },
];

export function getAgreementBySlug(slug: string): TradeAgreement | undefined {
  return tradeAgreements.find((a) => a.slug === slug);
}
