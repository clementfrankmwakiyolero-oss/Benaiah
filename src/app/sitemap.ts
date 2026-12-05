import type { MetadataRoute } from "next";
import { journalPosts } from "@/content/journal";
import { GEMSTONE_PROFILES } from "@/content/gemstones";
import { getPublishedSlugs } from "@/server/products";
import { absoluteUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/shop"), changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/atelier"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/ai-stylist"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/bespoke"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/pricing"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/journal"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/gemstone-guide"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/faq"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/legal/terms"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/legal/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];

  let productRoutes: MetadataRoute.Sitemap = [];
  try {
    const products = await getPublishedSlugs();
    productRoutes = products.map((product) => ({
      url: absoluteUrl(`/shop/${product.slug}`),
      lastModified: product.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  } catch {
    // Building without a database should not fail the sitemap.
  }

  const gemstoneRoutes: MetadataRoute.Sitemap = GEMSTONE_PROFILES.map((profile) => ({
    url: absoluteUrl(`/gemstones/${profile.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const journalRoutes: MetadataRoute.Sitemap = journalPosts.map((post) => ({
    url: absoluteUrl(`/journal/${post.slug}`),
    lastModified: new Date(post.publishedAt),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...productRoutes, ...gemstoneRoutes, ...journalRoutes];
}
