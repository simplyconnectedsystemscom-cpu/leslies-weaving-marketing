import type { MetadataRoute } from "next";
import { Client } from "pg";
import { getCoreCities, toSlug } from "@/data/locations";
import { PILLAR_PAGES } from "@/data/pillars";

export const dynamic = "force-dynamic";
export const revalidate = 3600; // Cache/revalidate every hour

const CHUNK_SIZE = 3000;

export async function generateSitemaps() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  const countRes = await client.query(
    "SELECT COUNT(*) as count FROM page_indexing WHERE is_active = 1 AND slug_category = 'fabric'"
  );
  await client.end();

  const dbCount = parseInt(countRes.rows[0].count, 10);
  const staticCount = 5 + PILLAR_PAGES.length + getCoreCities().length;
  const totalCount = staticCount + dbCount;

  const numChunks = Math.max(1, Math.ceil(totalCount / CHUNK_SIZE));
  const sitemaps = [];
  for (let i = 0; i < numChunks; i++) {
    sitemaps.push({ id: i });
  }
  return sitemaps;
}

export default async function sitemap(props: any): Promise<MetadataRoute.Sitemap> {
  const rawId = props ? props.id : undefined;
  const resolvedId =
    rawId && typeof rawId === "object" && typeof rawId.then === "function"
      ? await rawId
      : rawId;

  let sitemapId = parseInt(String(resolvedId), 10);
  if (isNaN(sitemapId)) {
    sitemapId = 0;
  }

  const startOffset = sitemapId * CHUNK_SIZE;
  const endOffset = startOffset + CHUNK_SIZE;

  const now = new Date();
  const baseUrl = "https://www.lesliesweavingstudio.com";

  // Construct core static entries
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/locations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/visualizer`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/drafts`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/brochure`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Add the 5 high-intent B2B trade pillar pages
  for (const pillar of PILLAR_PAGES) {
    staticEntries.push({
      url: `${baseUrl}/fabric/${pillar.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    });
  }

  // Add only the 12 core city hub pages
  for (const city of getCoreCities()) {
    const citySlug = toSlug(city.city);
    staticEntries.push({
      url: `${baseUrl}/locations/by-city/${citySlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  const entries: MetadataRoute.Sitemap = [];

  if (startOffset < staticEntries.length) {
    entries.push(...staticEntries.slice(startOffset, endOffset));
  }

  const dbOffset = Math.max(0, startOffset - staticEntries.length);
  const dbLimit = CHUNK_SIZE - entries.length;

  if (dbLimit > 0) {
    const client = new Client({
      connectionString: process.env.DATABASE_URL,
    });

    await client.connect();
    const res = await client.query(
      "SELECT url, updated_at FROM page_indexing WHERE is_active = 1 AND slug_category = 'fabric' ORDER BY id ASC LIMIT $1 OFFSET $2",
      [dbLimit, dbOffset]
    );
    await client.end();

    for (const row of res.rows) {
      entries.push({
        url: row.url,
        lastModified: row.updated_at ? new Date(row.updated_at) : now,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
