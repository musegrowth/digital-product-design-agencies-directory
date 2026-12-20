export type Agency = {
  slug: string;
  name: string;
  initials: string;
  accent: string;
  tagline: string;
  description: string;
  categories: string[];
  primaryCategory: string;
  location: string;
  country: string;
  founded: number;
  teamSize: string;
  minProject: string;
  hourlyRate: string;
  rating: number;
  reviews: number;
  verified: boolean;
  featured?: boolean;
  services: { name: string; share: number }[];
  industries: string[];
  clients: string[];
  highlights: string[];
};

/**
 * Agency profiles rendered at /agencies/[slug]. Empty until the ranked UI/UX
 * design agency list is ready: add one entry per agency (its `slug` must match
 * the agency in `src/data/listicles.json` so the listicle card links here).
 */
export const agencies: Agency[] = [];

export const featuredAgencies = agencies.filter((agency) => agency.featured).slice(0, 6);

export function getAgency(slug: string): Agency | undefined {
  return agencies.find((agency) => agency.slug === slug);
}

export function getAgenciesByCategory(categorySlug: string): Agency[] {
  return agencies.filter((agency) => agency.categories.includes(categorySlug));
}
