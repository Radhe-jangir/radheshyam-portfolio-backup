import type { MetadataRoute } from "next";
import { getPublicSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getPublicSiteData();
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "") ||
    data.profile.portfolioDomain ||
    "https://radheshyam.is-a.dev"
  ).replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/projects",
    "/experience",
    "/skills",
    "/about",
    "/certifications",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(data.updatedAt || Date.now()),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = data.projects
    .filter((p) => p.published)
    .map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: new Date(data.updatedAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const blogRoutes = data.blogPosts
    .filter((b) => b.published)
    .map((b) => ({
      url: `${baseUrl}/blog/${b.slug}`,
      lastModified: new Date(b.date || data.updatedAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
