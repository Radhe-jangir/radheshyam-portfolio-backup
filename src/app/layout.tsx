import type { Metadata } from "next";
import "./globals.css";
import { getPublicSiteData } from "@/lib/store";
import { SiteProvider } from "@/components/SiteContext";
import { Header } from "@/components/Header";
import { OceanFooter } from "@/components/OceanFooter";
import { IntroLoader } from "@/components/IntroLoader";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPublicSiteData();
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "") ||
    data.profile.portfolioDomain ||
    "https://radheshyam.is-a.dev";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: data.seo.defaultTitle,
      template: data.seo.titleTemplate || "%s — Radhe",
    },
    description: data.seo.description,
    keywords: data.seo.keywords,
    robots: {
      index: data.seo.allowIndexing,
      follow: data.seo.allowIndexing,
    },
    openGraph: {
      title: data.seo.defaultTitle,
      description: data.seo.description,
      url: baseUrl,
      siteName: data.profile.brandHandle,
      type: "website",
      ...(data.seo.ogImageUrl ? { images: [data.seo.ogImageUrl] } : {}),
    },
    icons: data.profile.faviconUrl ? { icon: data.profile.faviconUrl } : undefined,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteData = await getPublicSiteData();

  return (
    <html
      lang="en"
      data-theme={siteData.appearance.defaultTheme}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,600;12..96,700;12..96,800&family=Caveat:wght@500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen overflow-x-hidden antialiased">
        <SiteProvider initialData={siteData}>
          {siteData.settings.maintenanceMode ? (
            <main className="sky-band flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
              <div className="sky-noise" />
              <div className="relative z-10 max-w-xl rounded-3xl border border-white/25 bg-white/10 p-10 backdrop-blur-xl">
                <p className="eyebrow mb-4 text-[var(--sun)]">Maintenance Mode</p>
                <h1 className="section-heading">{siteData.profile.brand} is updating.</h1>
                <p className="mt-4 text-white/80">{siteData.settings.maintenanceMessage}</p>
                <a
                  href="/admin"
                  className="btn-pill btn-light mt-8"
                >
                  Admin Sign In
                </a>
              </div>
            </main>
          ) : (
            <>
              <IntroLoader />
              <Header />
              <main className="min-h-screen">{children}</main>
              <OceanFooter />
            </>
          )}
        </SiteProvider>
      </body>
    </html>
  );
}
