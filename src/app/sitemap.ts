import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllCaseStudies, getAllInsights } from "@/lib/cms";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes = [
    "",
    "/about",
    "/capabilities",
    "/approach",
    "/industries",
    "/case-studies",
    "/insights",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const caseStudyRoutes = getAllCaseStudies().map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.slug}`,
    lastModified: new Date(cs.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const insightRoutes = getAllInsights().map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudyRoutes, ...insightRoutes];
}
