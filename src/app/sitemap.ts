import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/projects", "/contact"];
  const projectRoutes = PROJECTS.map((p) => `/projects/${p.slug}`);

  return [...staticRoutes, ...projectRoutes].map((route) => ({
    url: `https://rrconstructionsdevelopers.com${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/projects/") ? 0.7 : 0.85,
  }));
}
