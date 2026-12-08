import caseStudiesRaw from "@/content/case-studies.json";
import insightsRaw from "@/content/insights.json";

export interface CaseStudy {
  slug: string;
  title: string;
  sector: string;
  engagementType: string;
  verified: boolean;
  statusLabel: string;
  published: boolean;
  datePublished: string;
  summary: string;
  clientOverview: string;
  businessChallenge: string;
  strategicApproach: string;
  execution: string;
  measurableOutcome: string;
}

export type InsightCategory =
  | "Business growth"
  | "Digital transformation"
  | "Search and AI visibility"
  | "Performance marketing"
  | "Customer acquisition"
  | "Brand strategy";

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  published: boolean;
  datePublished: string;
  readingTime: string;
  author: string;
  excerpt: string;
  content: string[];
}

export const insightCategories: InsightCategory[] = [
  "Business growth",
  "Digital transformation",
  "Search and AI visibility",
  "Performance marketing",
  "Customer acquisition",
  "Brand strategy",
];

/**
 * CMS-ready data access layer.
 * Currently reads structured JSON collections in `src/content/`.
 * Replace these functions with Sanity, Contentful, or Strapi API queries
 * without changing page or component interfaces.
 */
export function getAllCaseStudies(): CaseStudy[] {
  return (caseStudiesRaw as CaseStudy[])
    .filter((item) => item.published)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getAllCaseStudies().find((item) => item.slug === slug);
}

export function getAllInsights(): InsightArticle[] {
  return (insightsRaw as InsightArticle[])
    .filter((item) => item.published)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return getAllInsights().find((item) => item.slug === slug);
}
