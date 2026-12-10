import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/**
 * Bump a page's date when its content actually changes. Google ignores
 * lastModified if it is always "today".
 */
const pages: { path: string; updated: string; priority: number }[] = [
  { path: "", updated: "2026-12-10", priority: 1 },
  { path: "/projects", updated: "2026-12-03", priority: 0.9 },
  { path: "/work", updated: "2026-12-03", priority: 0.85 },
  { path: "/about", updated: "2026-12-03", priority: 0.8 },
  { path: "/resume", updated: "2026-12-10", priority: 0.7 },
  { path: "/skills", updated: "2026-12-03", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  return pages.map(({ path, updated, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(updated),
    changeFrequency: "monthly",
    priority,
  }));
}
