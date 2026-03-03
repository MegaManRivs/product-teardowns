import type { MetadataRoute } from "next";
import { getAllTeardowns } from "@/lib/teardowns";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/wallets`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const teardownRoutes: MetadataRoute.Sitemap = getAllTeardowns()
    .filter((teardown) => teardown.status === "published")
    .map((teardown) => ({
      url: `${SITE_URL}/${teardown.category}/${teardown.slug}`,
      lastModified: new Date(teardown.dateAnalysed),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...teardownRoutes];
}
