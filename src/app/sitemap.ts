import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/constants/blog-posts";
import { practiceAreas } from "@/lib/constants/practice-areas";
import { locations } from "@/lib/constants/locations";
import { siteConfig } from "@/lib/constants/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/contact", priority: 0.8 },
    { path: "/book-consultation", priority: 0.9 },
    { path: "/blog", priority: 0.6 },
    { path: "/lawyer-in", priority: 0.8 },
    ...locations.map(({ slug }) => ({
      path: `/lawyer-in/${slug}`,
      priority: 0.8,
    })),
    ...practiceAreas.map(({ slug }) => ({
      path: `/practice-areas/${slug}`,
      priority: 0.7,
    })),
    ...blogPosts.map(({ slug }) => ({
      path: `/blog/${slug}`,
      priority: 0.6,
    })),
  ];

  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
  }));
}
