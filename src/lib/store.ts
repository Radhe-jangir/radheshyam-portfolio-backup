import fs from "node:fs/promises";
import path from "node:path";
import { DEFAULT_SITE_DATA } from "./default-data";
import { getSupabaseServerClient, isSupabaseConfigured } from "./supabase";
import type { ContactMessage, SiteData } from "./types";

const LOCAL_STORE_PATH = path.join(process.cwd(), "data", "local-store.json");

function mergeWithDefaults(input: Partial<SiteData> | null | undefined): SiteData {
  if (!input || typeof input !== "object") {
    return structuredClone(DEFAULT_SITE_DATA);
  }
  return {
    ...DEFAULT_SITE_DATA,
    ...input,
    profile: { ...DEFAULT_SITE_DATA.profile, ...(input.profile ?? {}) },
    appearance: { ...DEFAULT_SITE_DATA.appearance, ...(input.appearance ?? {}) },
    seo: { ...DEFAULT_SITE_DATA.seo, ...(input.seo ?? {}) },
    settings: { ...DEFAULT_SITE_DATA.settings, ...(input.settings ?? {}) },
    analytics: {
      totalVisits: input.analytics?.totalVisits ?? DEFAULT_SITE_DATA.analytics.totalVisits,
      dailyVisits: Array.isArray(input.analytics?.dailyVisits)
        ? input.analytics.dailyVisits
        : DEFAULT_SITE_DATA.analytics.dailyVisits,
    },
    navigation: Array.isArray(input.navigation) ? input.navigation : DEFAULT_SITE_DATA.navigation,
    footerLinks: Array.isArray(input.footerLinks) ? input.footerLinks : DEFAULT_SITE_DATA.footerLinks,
    sections: Array.isArray(input.sections) ? input.sections : DEFAULT_SITE_DATA.sections,
    projects: Array.isArray(input.projects) ? input.projects : DEFAULT_SITE_DATA.projects,
    experience: Array.isArray(input.experience) ? input.experience : DEFAULT_SITE_DATA.experience,
    skills: Array.isArray(input.skills) ? input.skills : DEFAULT_SITE_DATA.skills,
    education: Array.isArray(input.education) ? input.education : DEFAULT_SITE_DATA.education,
    certificates: Array.isArray(input.certificates) ? input.certificates : DEFAULT_SITE_DATA.certificates,
    services: Array.isArray(input.services) ? input.services : DEFAULT_SITE_DATA.services,
    processSteps: Array.isArray(input.processSteps) ? input.processSteps : DEFAULT_SITE_DATA.processSteps,
    testimonials: Array.isArray(input.testimonials) ? input.testimonials : DEFAULT_SITE_DATA.testimonials,
    blogPosts: Array.isArray(input.blogPosts) ? input.blogPosts : DEFAULT_SITE_DATA.blogPosts,
    messages: Array.isArray(input.messages) ? input.messages : DEFAULT_SITE_DATA.messages,
  };
}

function isVercelWithoutSupabase(): boolean {
  return Boolean(process.env.VERCEL && !isSupabaseConfigured());
}

function getSiteBaseError(): Error {
  return new Error(
    "Persistent storage is not configured on this serverless deployment. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in your Vercel Environment Variables (and run supabase/schema.sql) so edits, uploads, and messages persist.",
  );
}

async function readLocalStore(): Promise<SiteData> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return mergeWithDefaults(parsed);
  } catch {
    const fresh = structuredClone(DEFAULT_SITE_DATA);
    if (!isVercelWithoutSupabase()) {
      await writeLocalStore(fresh);
    }
    return fresh;
  }
}

async function writeLocalStore(data: SiteData): Promise<void> {
  if (isVercelWithoutSupabase()) {
    throw getSiteBaseError();
  }
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export async function getSiteData(): Promise<SiteData> {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("portfolio_site")
        .select("data")
        .eq("id", "primary")
        .maybeSingle();

      if (!error && data?.data) {
        return mergeWithDefaults(data.data as Partial<SiteData>);
      }

      if (!error && !data && process.env.SUPABASE_SERVICE_ROLE_KEY) {
        try {
          const fresh = structuredClone(DEFAULT_SITE_DATA);
          await saveSiteData(fresh);
          return fresh;
        } catch {
          return structuredClone(DEFAULT_SITE_DATA);
        }
      }
    }
  }

  return readLocalStore();
}

export async function getPublicSiteData(): Promise<Omit<SiteData, "messages">> {
  const full = await getSiteData();
  const { messages: _private, ...publicData } = full;
  void _private;
  return publicData;
}

export async function saveSiteData(nextData: SiteData): Promise<SiteData> {
  const normalized: SiteData = {
    ...mergeWithDefaults(nextData),
    updatedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("portfolio_site").upsert(
        {
          id: "primary",
          data: normalized,
          updated_at: normalized.updatedAt,
        },
        { onConflict: "id" },
      );
      if (error) {
        throw new Error(`Supabase save failed: ${error.message}`);
      }
      return normalized;
    }
  }

  await writeLocalStore(normalized);
  return normalized;
}

export async function appendContactMessage(
  msg: Omit<ContactMessage, "id" | "createdAt" | "read">,
): Promise<ContactMessage> {
  const created: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: msg.name.trim(),
    email: msg.email.trim(),
    subject: msg.subject.trim(),
    message: msg.message.trim(),
    createdAt: new Date().toISOString(),
    read: false,
  };

  const current = await getSiteData();
  current.messages = [created, ...current.messages].slice(0, 200);
  await saveSiteData(current);

  if (isSupabaseConfigured()) {
    const supabase = getSupabaseServerClient();
    if (supabase) {
      await supabase.from("contact_messages").insert({
        name: created.name,
        email: created.email,
        subject: created.subject,
        message: created.message,
      });
    }
  }

  return created;
}

export async function incrementVisit(): Promise<void> {
  if (isVercelWithoutSupabase()) return;
  if (process.env.VERCEL && !process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  const current = await getSiteData();
  if (!current.settings.analyticsEnabled) return;

  const today = new Date().toISOString().slice(0, 10);
  current.analytics.totalVisits = (current.analytics.totalVisits || 0) + 1;

  const existing = current.analytics.dailyVisits.find((d) => d.date === today);
  if (existing) {
    existing.count += 1;
  } else {
    current.analytics.dailyVisits.push({ date: today, count: 1 });
    if (current.analytics.dailyVisits.length > 30) {
      current.analytics.dailyVisits = current.analytics.dailyVisits.slice(-30);
    }
  }

  await saveSiteData(current);
}

export function getStorageMode(): "supabase" | "local-json" {
  return isSupabaseConfigured() ? "supabase" : "local-json";
}

export function isServerlessReadOnly(): boolean {
  return isVercelWithoutSupabase();
}
