import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/data/site";
import { agencyProfileSlugs, publishedListicleSlugs } from "@/lib/listicle";

const staticRoutes = [
  "",
  "/categories",
  "/categories/services",
  "/agencies",
  "/how-we-rank",
  "/for-enterprises",
  "/for-enterprises/rewards",
  "/search",
  "/submit-project",
  "/list-your-agency",
  "/contact",
  "/privacy",
  "/terms",
  "/login",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Listicle pages authored in listicles.json plus every legacy category route
  // that has not been held back as a draft.
  const categoryRoutes = publishedListicleSlugs();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...categoryRoutes.map((slug) => ({
      url: `${siteConfig.url}/categories/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...agencyProfileSlugs().map((slug) => ({
      url: `${siteConfig.url}/agencies/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
