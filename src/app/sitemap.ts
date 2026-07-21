import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/contact", priority: 0.8 },
    { path: "/book-consultation", priority: 0.9 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
  }));
}
