import type { MetadataRoute } from "next";
import { projects } from "./data/projects";
import { siteUrl } from "./data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({ url: `${siteUrl}/projects/${project.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
