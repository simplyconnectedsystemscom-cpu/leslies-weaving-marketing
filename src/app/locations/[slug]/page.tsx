import { permanentRedirect } from "next/navigation";
import {
  CITIES,
  getLocationPageBySlug,
  isCoreCity,
  resolveCanonicalKeywordSlug,
  toSlug,
} from "@/data/locations";

export const dynamic = "force-dynamic";

function resolveRedirectTarget(slug: string): string {
  const pageData = getLocationPageBySlug(slug);
  if (pageData) {
    const citySlug = toSlug(pageData.city);
    const kwSlug = slug.substring(citySlug.length + 1);
    if (isCoreCity(citySlug)) {
      return `/fabric/${citySlug}/${resolveCanonicalKeywordSlug(kwSlug)}`;
    }
    return "/locations";
  }

  // Fallback: match longest core city prefix if keyword slug was non-standard
  const sortedCities = [...CITIES].sort((a, b) => b.city.length - a.city.length);
  for (const c of sortedCities) {
    const citySlug = toSlug(c.city);
    if (slug === citySlug || slug.startsWith(`${citySlug}-`)) {
      if (isCoreCity(citySlug)) {
        const kwSlug = slug.startsWith(`${citySlug}-`) ? slug.substring(citySlug.length + 1) : "";
        return kwSlug
          ? `/fabric/${citySlug}/${resolveCanonicalKeywordSlug(kwSlug)}`
          : `/locations/by-city/${citySlug}`;
      }
      return "/locations";
    }
  }

  return "/locations";
}

export default async function LegacyLocationRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(resolveRedirectTarget(slug));
}
