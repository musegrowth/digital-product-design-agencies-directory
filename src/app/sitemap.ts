import type { MetadataRoute } from "next";

import { legalUpdated, siteConfig } from "@/lib/data/site";
import { methodologyUpdated } from "@/lib/data/methodology";
import {
  agencyProfileSlugs,
  listicleDataUpdated,
  listicleUpdated,
  publishedListicleSlugs,
} from "@/lib/listicle";

/*
 * `lastmod` is only given where we know when the content really changed:
 * pages built from listicles.json use its `updated` date, the method and
 * legal pages use their revision date. Pages with no tracked date leave it
 * out, which is better than a date that moves on every deploy.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const data = listicleDataUpdated();

  const pages: { route: string; updated?: Date }[] = [
    // These list agencies, so they change when the agency data does.
    { route: "", updated: data },
    { route: "/categories", updated: data },
    { route: "/agencies", updated: data },
    { route: "/categories/services" },
    { route: "/how-we-rank", updated: new Date(methodologyUpdated) },
    { route: "/submit-project" },
    { route: "/list-your-agency" },
    { route: "/contact" },
    { route: "/privacy", updated: new Date(legalUpdated.privacy) },
    { route: "/terms", updated: new Date(legalUpdated.terms) },
    ...publishedListicleSlugs().map((slug) => ({
      route: `/categories/${slug}`,
      updated: listicleUpdated(slug),
    })),
    ...agencyProfileSlugs().map((slug) => ({
      route: `/agencies/${slug}`,
      updated: data,
    })),
  ];

  return pages.map(({ route, updated }) => ({
    url: `${siteConfig.url}${route}`,
    ...(updated ? { lastModified: updated } : {}),
  }));
}
