import listicleFile from "@/data/listicles.json";

import { slugify } from "@/lib/utils";
import { agencies as legacyAgencies } from "@/lib/data/agencies";
import { categories as legacyCategories } from "@/lib/data/categories";
import { normalizeListicle } from "./normalize";
import type {
  Listicle,
  ListicleAgency,
  ListicleFile,
  RawAgency,
  RawSubCategory,
} from "./types";

/* -------------------------------------------------------------------------- */
/*  The JSON file is the source of truth.                                      */
/*                                                                            */
/*  `src/data/listicles.json` holds categories → sub_categories → agencies.    */
/*  Everything below is read-only derivation: no component ever imports the    */
/*  JSON directly, and nothing here writes content of its own.                 */
/*                                                                            */
/*  Categories that have not been migrated into the JSON yet fall back to the  */
/*  legacy TypeScript dataset, adapted into exactly the same shape, so every   */
/*  /categories/[slug] page renders the same UI.                               */
/* -------------------------------------------------------------------------- */

const file = listicleFile as unknown as ListicleFile;

const defaults = {
  lists: file.defaults?.lists,
  summarize_prompt: file.defaults?.summarize_prompt,
};

/** Every ranked agency has a profile page at /agencies/[slug]; cards link there. */
function withProfileRoutes(listicle: Listicle): Listicle {
  for (const agency of listicle.agencies) {
    agency.profileHref = `/agencies/${agency.slug}`;
    agency.profileExternal = false;
  }
  return listicle;
}

const bySlug = new Map<string, Listicle>();
/** Slugs explicitly unpublished in the JSON — these must not fall back to legacy. */
const draftSlugs = new Set<string>();

for (const category of file.categories ?? []) {
  for (const sub of category.sub_categories ?? []) {
    if (sub.flag === "draft") {
      draftSlugs.add(sub.slug);
      continue;
    }
    bySlug.set(sub.slug, withProfileRoutes(normalizeListicle(category, sub, defaults)));
  }
}

/* -------------------------------------------------------------------------- */
/*  Legacy adapter                                                            */
/* -------------------------------------------------------------------------- */

function legacyToRawAgency(
  agency: (typeof legacyAgencies)[number],
  index: number,
): RawAgency {
  const [city = "", region = ""] = agency.location
    .split(",")
    .map((part) => part.trim());

  const badges = [
    agency.verified ? "verified" : "",
    agency.rating >= 4.8 ? "top_rated" : "",
    agency.featured ? "enterprise_ready" : "",
  ].filter(Boolean);

  return {
    slug: agency.slug,
    agency_title: agency.name,
    rank: index + 1,
    flag: agency.country === "United States" ? "🇺🇸" : "",
    logo: { initials: agency.initials, gradient: agency.accent },
    tagline: agency.tagline,
    description: agency.description,
    location: {
      city,
      state: region || agency.country,
      country: agency.country,
    },
    team_size: agency.teamSize,
    founded: agency.founded,
    min_project: agency.minProject,
    hourly_rate: agency.hourlyRate,
    rating: agency.rating,
    reviews: agency.reviews,
    badges,
    services: agency.services.map((service) => service.name),
    industries: agency.industries,
    highlights: agency.highlights,
    website_url: "",
    linkedin_url: "",
    clutch_url: "",
    designrush_url: "",
  };
}

function legacyListicle(slug: string): Listicle | undefined {
  const category = legacyCategories.find((item) => item.slug === slug);
  if (!category) return undefined;

  const matched = legacyAgencies.filter((agency) =>
    agency.categories.includes(category.slug),
  );

  const sub: RawSubCategory = {
    slug: category.slug,
    name: category.name,
    flag: "published",
    meta_title: `Top ${category.name} Agencies`,
    meta_description: matched.length
      ? `${matched.length} vetted ${category.name.toLowerCase()} agencies, ranked on portfolio quality, client evidence, and design process. ${category.description}`
      : `${category.description} Verified rankings for this category publish soon.`,
    heading: `Top ${category.name} Agencies`,
    description: category.description,
    agencies: matched.map(legacyToRawAgency),
  };

  return withProfileRoutes(
    normalizeListicle(
      { slug: slugify(category.group), name: category.group },
      sub,
      defaults,
    ),
  );
}

/* -------------------------------------------------------------------------- */
/*  Public API                                                                */
/* -------------------------------------------------------------------------- */

export function getListicle(slug: string): Listicle | undefined {
  if (draftSlugs.has(slug)) return undefined;
  return bySlug.get(slug) ?? legacyListicle(slug);
}

export function listicleSlugs(): string[] {
  return Array.from(bySlug.keys());
}

/** Every routable listicle: JSON pages plus legacy categories not held back as drafts. */
export function publishedListicleSlugs(): string[] {
  const slugs = new Set(bySlug.keys());
  for (const category of legacyCategories) {
    if (!draftSlugs.has(category.slug)) slugs.add(category.slug);
  }
  return Array.from(slugs);
}

/**
 * Agencies for the home page: the top-ranked entries across every published
 * listicle, best rank first, each agency once.
 */
export function getFeaturedListicleAgencies(limit = 6): ListicleAgency[] {
  const seen = new Set<string>();
  const all: ListicleAgency[] = [];
  for (const slug of publishedListicleSlugs()) {
    for (const agency of getListicle(slug)?.agencies ?? []) {
      if (seen.has(agency.slug)) continue;
      seen.add(agency.slug);
      all.push(agency);
    }
  }
  return all.sort((a, b) => a.rank - b.rank).slice(0, limit);
}

export type AgencyPlacement = {
  slug: string;
  name: string;
  rank: number;
  total: number;
};

/**
 * One agency and every published ranking it appears in, best rank first.
 * The agency data comes from its best-ranked entry.
 */
export function getAgencyProfile(
  slug: string,
): { agency: ListicleAgency; placements: AgencyPlacement[] } | undefined {
  const placements: AgencyPlacement[] = [];
  let agency: ListicleAgency | undefined;

  for (const listicleSlug of publishedListicleSlugs()) {
    const listicle = getListicle(listicleSlug);
    const entry = listicle?.agencies.find((item) => item.slug === slug);
    if (!listicle || !entry) continue;
    placements.push({
      slug: listicle.slug,
      name: listicle.name,
      rank: entry.rank,
      total: listicle.agencies.length,
    });
    if (!agency || entry.rank < agency.rank) agency = entry;
  }

  if (!agency) return undefined;
  return { agency, placements: placements.sort((a, b) => a.rank - b.rank) };
}

/** Slugs of every agency that has a profile page. */
export function agencyProfileSlugs(): string[] {
  return getFeaturedListicleAgencies(Number.MAX_SAFE_INTEGER).map((agency) => agency.slug);
}

/** Sub-categories that sit under the same parent category, for the sidebar. */
export function getRelatedListicles(
  listicle: Listicle,
  limit = 6,
): { slug: string; name: string; count: number }[] {
  const fromJson = (file.categories ?? [])
    .filter((category) => category.slug === listicle.categorySlug)
    .flatMap((category) => category.sub_categories ?? [])
    .filter((sub) => sub.slug !== listicle.slug && sub.flag !== "draft")
    .map((sub) => ({
      slug: sub.slug,
      name: sub.name,
      count: (sub.agencies ?? []).length,
    }));

  const fromLegacy = legacyCategories
    .filter(
      (category) =>
        slugify(category.group) === listicle.categorySlug &&
        category.slug !== listicle.slug &&
        !draftSlugs.has(category.slug) &&
        !fromJson.some((item) => item.slug === category.slug),
    )
    .map((category) => ({
      slug: category.slug,
      name: category.name,
      count: legacyAgencies.filter((agency) =>
        agency.categories.includes(category.slug),
      ).length,
    }));

  return [...fromJson, ...fromLegacy].slice(0, limit);
}

export { file as listicleSource };
export * from "./types";
export {
  BADGES,
  PLATFORMS,
  TEAM_SIZE_BUCKETS,
  DEFAULT_LISTS,
} from "./normalize";
