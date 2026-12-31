import type { MetadataRoute } from "next";
import { getPublicSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const data = await getPublicSiteData();
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "") ||
    data.profile.portfolioDomain ||
    "https://radheshyam.is-a.dev"
  ).replace(/\/$/, "");

  return {
    rules: data.seo.allowIndexing
      ? [
          {
            userAgent: "*",
            allow: "/",
            disallow: ["/admin", "/api/admin/"],
          },
        ]
      : [
          {
            userAgent: "*",
            disallow: "/",
          },
        ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
