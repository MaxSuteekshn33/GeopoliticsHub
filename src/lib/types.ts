export type TermCategory =
  | "Trade & Economics"
  | "Geopolitics"
  | "Diplomacy"
  | "Security"
  | "International Development";

export interface Term {
  slug: string;
  name: string;
  category: TermCategory;
  simpleDefinition: string;
  oneLine: string;
  whyItMatters: string;
  example: string;
  indiaContext: string;
  frequentlySeenIn: string[];
  relatedTerms: string[]; // slugs
  lastUpdated: string;
}

export type AgreementType =
  | "FTA"
  | "PTA"
  | "CEPA"
  | "CECA"
  | "CECPA"
  | "ECTA"
  | "TEPA"
  | "Regional Agreement";

export type AgreementStatus = "In Force" | "Signed" | "Under Negotiation" | "Proposed";

export interface TradeAgreement {
  slug: string;
  name: string;
  type: AgreementType;
  partners: string[];
  year: number;
  implementation: string;
  status: AgreementStatus;
  keyFeatures: string[];
  tariffCoverage?: string;
  keySectors: string[];
  strategicImportance: string;
  indiaImpact: string;
  relatedTerms: string[];
  lastUpdated: string;
}

export type OrgCategory =
  | "International Institutions"
  | "Political & Strategic Groups"
  | "Economic & Trade Blocs"
  | "Energy Organisations";

export interface Organisation {
  slug: string;
  name: string;
  fullForm: string;
  category: OrgCategory;
  founded: string;
  headquarters: string;
  members: string;
  purpose: string;
  keyFunctions: string[];
  indiaRelationship: string;
  whyItMatters: string;
  currentRelevance: string;
  relatedOrganisations: string[];
  lastUpdated: string;
}

export type InitiativeCategory =
  | "Connectivity & Infrastructure"
  | "Strategic & Diplomatic"
  | "Economic & Industrial"
  | "Long-Term Vision";

export interface Initiative {
  slug: string;
  name: string;
  category: InitiativeCategory;
  launchYear: string;
  objective: string;
  indiaContext: string;
  importance: string;
  relatedTerms: string[];
  lastUpdated: string;
}

export interface SDG {
  number: number;
  name: string;
  simpleExplanation: string;
  keyTargets: string[];
  indiaRelevance: string;
  relatedInitiatives: string[];
}

export type NewsCategory =
  | "India"
  | "Trade"
  | "China"
  | "USA"
  | "Europe"
  | "West Asia"
  | "Russia-Ukraine"
  | "Indo-Pacific"
  | "South Asia"
  | "Energy"
  | "Global Economy";

export interface NewsItem {
  slug: string;
  headline: string;
  source: string;
  publishedAt: string;
  category: NewsCategory;
  countries: string[];
  summary: string;
  whyItMatters: string[];
  indiaAngle: string;
  relatedTerms: string[];
  isSample?: boolean;
}

export interface CountryProfile {
  slug: string;
  name: string;
  region: string;
  indiaRelationship: string;
  keyIssues: string[];
  relatedAgreements: string[];
}
