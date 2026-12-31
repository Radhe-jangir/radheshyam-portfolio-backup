"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  Inbox,
  LayoutDashboard,
  Layers,
  Lock,
  LogOut,
  Palette,
  PenSquare,
  Save,
  Settings,
  Trash2,
  Upload,
  User,
} from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BlogEditor,
  CertificatesEditor,
  ExperienceEducationEditor,
  ProfileEditor,
  ProjectsEditor,
  SkillsEditor,
} from "./AdminModules";
import { FileUploadButton } from "./FileUploadButton";
import type { SiteData } from "@/lib/types";

type TabId =
  | "overview"
  | "profile"
  | "projects"
  | "experience"
  | "skills"
  | "certificates"
  | "appearance"
  | "sections"
  | "blog"
  | "seo"
  | "inbox";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "profile", label: "Profile", icon: User },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "experience", label: "Experience & Edu", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "sections", label: "Sections & Nav", icon: Layers },
  { id: "blog", label: "Blog CMS", icon: PenSquare },
  { id: "seo", label: "SEO & Settings", icon: Settings },
  { id: "inbox", label: "Inbox", icon: Inbox },
];

const inputCls =
  "w-full rounded-xl border bg-[var(--bg)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand)]";

export function AdminClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [storageMode, setStorageMode] = useState<"supabase" | "local-json">("local-json");
  const [usingDefaultPass, setUsingDefaultPass] = useState(false);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [data, setData] = useState<SiteData | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmState, setConfirmState] = useState<{
    label: string;
    action: () => void;
  } | null>(null);

  const loadAdminData = async () => {
    const res = await fetch("/api/admin/site");
    if (res.ok) {
      const json = (await res.json()) as { data: SiteData; storageMode: "supabase" | "local-json" };
      setData(json.data);
      setStorageMode(json.storageMode);
    }
  };

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then(
        async (json: {
          authenticated: boolean;
          storageMode: "supabase" | "local-json";
          usingDefaultPassword?: boolean;
        }) => {
          setAuthenticated(json.authenticated);
          setStorageMode(json.storageMode);
          setUsingDefaultPass(Boolean(json.usingDefaultPassword));
          if (json.authenticated) {
            await loadAdminData();
          }
          setAuthChecked(true);
        },
      )
      .catch(() => setAuthChecked(true));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok) {
      setLoginError(json.error || "Sign in failed.");
      return;
    }
    setAuthenticated(true);
    await loadAdminData();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
  };

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setSaveError(null);
    try {
      const res = await fetch("/api/admin/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { data?: SiteData; error?: string };
      if (res.ok && json.data) {
        setData(json.data);
        setSavedNotice(true);
        setTimeout(() => setSavedNotice(false), 2600);
      } else {
        setSaveError(json.error || "Failed to save changes.");
      }
    } catch {
      setSaveError("Network error while saving changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await fetch("/api/admin/backup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: text,
    });
    if (res.ok) {
      const json = (await res.json()) as { data: SiteData };
      setData(json.data);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2600);
    }
  };

  const confirmDelete = (label: string, action: () => void) => {
    setConfirmState({ label, action });
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ background: "var(--bg)" }}>
        <p className="eyebrow opacity-60">Loading admin...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="sky-band flex min-h-screen items-center justify-center px-4 py-16">
        <div className="sky-noise" />
        <form
          onSubmit={handleLogin}
          className="relative z-10 w-full max-w-md space-y-5 rounded-[2rem] border border-white/30 bg-white/12 p-8 text-white shadow-2xl backdrop-blur-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0b1733]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="eyebrow text-[var(--sun)]">Protected CMS</p>
              <h1 className="font-display text-2xl font-extrabold">Admin Sign In</h1>
            </div>
          </div>

          {usingDefaultPass && (
            <div className="rounded-2xl border border-amber-200/40 bg-amber-400/15 p-3 text-xs text-amber-100">
              Dev defaults active — configure <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>, and <code>ADMIN_SESSION_SECRET</code> in <code>.env.local</code> / Vercel before going live.
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-white/80">Email</label>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="admin@radheshyam.is-a.dev"
              className="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-white/80">Password</label>
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-white"
            />
          </div>

          {loginError && <p className="text-sm text-red-200">{loginError}</p>}

          <button type="submit" className="btn-pill btn-light w-full py-3.5">
            Sign in to dashboard
          </button>

          <Link href="/" className="block text-center text-xs text-white/75 hover:text-white">
            ← Return to public portfolio
          </Link>
        </form>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ background: "var(--bg)" }}>
        <p className="eyebrow opacity-60">Loading workspace...</p>
      </div>
    );
  }

  const unreadCount = data.messages.filter((m) => !m.read).length;

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      {/* Top Bar */}
      <div
        className="sticky top-0 z-40 border-b px-4 py-3 backdrop-blur-xl md:px-6"
        style={{ background: "color-mix(in srgb, var(--bg) 88%, transparent)", borderColor: "var(--border)" }}
      >
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-extrabold">{data.profile.brandHandle} CMS</span>
            <span className="rounded-full border px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-wider opacity-75" style={{ borderColor: "var(--border)" }}>
              {storageMode === "supabase" ? "Supabase Connected" : "Local Persistent Store"}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-500">
                <CheckCircle2 className="h-4 w-4" /> Saved & published
              </span>
            )}
            <Link href="/" target="_blank" className="btn-pill btn-outline py-2">
              Preview <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button type="button" onClick={handleSave} disabled={saving} className="btn-pill btn-brand py-2">
              <Save className="h-3.5 w-3.5" /> {saving ? "Saving..." : "Save & Publish"}
            </button>
            <button type="button" onClick={handleLogout} className="rounded-full border p-2 opacity-70 hover:opacity-100" style={{ borderColor: "var(--border)" }} title="Sign out">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Layout */}
      {saveError && (
        <div className="mx-auto mt-4 max-w-[1440px] px-4 md:px-6">
          <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {saveError}
          </div>
        </div>
      )}
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-6 md:grid-cols-12 md:px-6">
        {/* Sidebar */}
        <aside className="md:col-span-3 lg:col-span-2">
          <nav className="flex gap-1.5 overflow-x-auto pb-2 md:sticky md:top-20 md:flex-col md:overflow-visible">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                    active ? "bg-[var(--brand)] text-white shadow-sm" : "hover:bg-[var(--bg-sunken)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {t.label}
                  </span>
                  {t.id === "inbox" && unreadCount > 0 && (
                    <span className="rounded-full bg-[var(--sun)] px-2 py-0.5 text-[10px] font-bold text-[#0b1733]">
                      {unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Panel */}
        <main className="md:col-span-9 lg:col-span-10">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  { label: "Total Projects", val: data.projects.length },
                  { label: "Published Projects", val: data.projects.filter((p) => p.published).length },
                  { label: "Experience Entries", val: data.experience.length },
                  { label: "Uploaded Certs", val: data.certificates.filter((c) => c.published && c.fileUrl).length },
                  { label: "Tracked Visits", val: data.analytics.totalVisits },
                ].map((k) => (
                  <div key={k.label} className="rounded-3xl border p-5" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
                    <p className="eyebrow opacity-60">{k.label}</p>
                    <p className="font-display mt-2 text-4xl font-extrabold">{k.val}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border p-6" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
                <h3 className="font-display text-xl font-extrabold">Portfolio Visits (Real Counter)</h3>
                <p className="text-xs opacity-60">Starts at 0 — counts real public sessions only.</p>
                <div className="mt-4 h-[260px] w-full">
                  {data.analytics.dailyVisits.length === 0 ? (
                    <div className="flex h-full items-center justify-center rounded-2xl text-sm opacity-55" style={{ background: "var(--bg-sunken)" }}>
                      No visit data yet. Open your public homepage to record the first session.
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data.analytics.dailyVisits}>
                        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="count" stroke="#3f8fd6" fill="#3f8fd6" fillOpacity={0.22} />
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "profile" && <ProfileEditor data={data} onChange={setData} />}
          {activeTab === "projects" && <ProjectsEditor data={data} onChange={setData} onConfirmDelete={confirmDelete} />}
          {activeTab === "experience" && <ExperienceEducationEditor data={data} onChange={setData} onConfirmDelete={confirmDelete} />}
          {activeTab === "skills" && <SkillsEditor data={data} onChange={setData} onConfirmDelete={confirmDelete} />}
          {activeTab === "certificates" && <CertificatesEditor data={data} onChange={setData} onConfirmDelete={confirmDelete} />}
          {activeTab === "blog" && <BlogEditor data={data} onChange={setData} onConfirmDelete={confirmDelete} />}

          {activeTab === "appearance" && (
            <div className="rounded-3xl border p-6 space-y-6" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
              <h3 className="font-display text-xl font-extrabold">Website Appearance</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium opacity-70">Default Theme</label>
                  <select
                    className={inputCls}
                    style={{ borderColor: "var(--border)" }}
                    value={data.appearance.defaultTheme}
                    onChange={(e) =>
                      setData({ ...data, appearance: { ...data.appearance, defaultTheme: e.target.value as "light" | "dark" } })
                    }
                  >
                    <option value="light">Sky Light (Paper & Blueprint)</option>
                    <option value="dark">Starry Night (Dark Mode)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium opacity-70">Accent Color (Light)</label>
                  <input type="color" className="h-10 w-full rounded-xl border" value={data.appearance.accentLight} onChange={(e) => setData({ ...data, appearance: { ...data.appearance, accentLight: e.target.value } })} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium opacity-70">Accent Color (Dark)</label>
                  <input type="color" className="h-10 w-full rounded-xl border" value={data.appearance.accentDark} onChange={(e) => setData({ ...data, appearance: { ...data.appearance, accentDark: e.target.value } })} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium opacity-70">Sky Top Gradient</label>
                  <input type="color" className="h-10 w-full rounded-xl border" value={data.appearance.heroFrom} onChange={(e) => setData({ ...data, appearance: { ...data.appearance, heroFrom: e.target.value } })} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium opacity-70">Sky Mid Gradient</label>
                  <input type="color" className="h-10 w-full rounded-xl border" value={data.appearance.heroMid} onChange={(e) => setData({ ...data, appearance: { ...data.appearance, heroMid: e.target.value } })} />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium opacity-70">Sky Bottom Gradient</label>
                  <input type="color" className="h-10 w-full rounded-xl border" value={data.appearance.heroTo} onChange={(e) => setData({ ...data, appearance: { ...data.appearance, heroTo: e.target.value } })} />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {(
                  [
                    ["enableClouds", "Drifting Sky Clouds"],
                    ["enableParticles", "Night Stars & Fireflies"],
                    ["enableCustomCursor", "Custom SVG Cursor"],
                    ["enableIntroLoader", "Signature Intro Loader"],
                    ["enableSounds", "UI Sound Toggle"],
                    ["enableMusic", "Ambient Music Toggle"],
                    ["showHandwrittenNotes", "Handwritten Margin Notes"],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2.5 rounded-2xl border p-3.5 text-sm" style={{ borderColor: "var(--border)" }}>
                    <input
                      type="checkbox"
                      checked={data.appearance[key]}
                      onChange={(e) =>
                        setData({ ...data, appearance: { ...data.appearance, [key]: e.target.checked } })
                      }
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === "sections" && (
            <div className="space-y-6">
              <div className="rounded-3xl border p-6" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
                <h3 className="font-display text-xl font-extrabold">Homepage Section Order & Visibility</h3>
                <div className="mt-4 space-y-2.5">
                  {data.sections.map((sec, idx) => (
                    <div key={sec.key} className="grid items-center gap-3 rounded-2xl border p-3.5 md:grid-cols-12" style={{ borderColor: "var(--border)" }}>
                      <div className="flex items-center gap-2 md:col-span-3">
                        <input
                          type="checkbox"
                          checked={sec.visible}
                          onChange={(e) =>
                            setData({
                              ...data,
                              sections: data.sections.map((s) =>
                                s.key === sec.key ? { ...s, visible: e.target.checked } : s,
                              ),
                            })
                          }
                        />
                        <span className="font-semibold text-sm">{sec.label}</span>
                      </div>
                      <input
                        className={`${inputCls} md:col-span-4`}
                        style={{ borderColor: "var(--border)" }}
                        value={sec.title}
                        onChange={(e) =>
                          setData({
                            ...data,
                            sections: data.sections.map((s) =>
                              s.key === sec.key ? { ...s, title: e.target.value } : s,
                            ),
                          })
                        }
                      />
                      <input
                        className={`${inputCls} md:col-span-3`}
                        style={{ borderColor: "var(--border)" }}
                        value={sec.eyebrow}
                        onChange={(e) =>
                          setData({
                            ...data,
                            sections: data.sections.map((s) =>
                              s.key === sec.key ? { ...s, eyebrow: e.target.value } : s,
                            ),
                          })
                        }
                      />
                      <div className="flex justify-end gap-1.5 md:col-span-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (idx === 0) return;
                            const copy = [...data.sections];
                            const [item] = copy.splice(idx, 1);
                            copy.splice(idx - 1, 0, item);
                            setData({ ...data, sections: copy });
                          }}
                          className="rounded-lg border p-1.5"
                          style={{ borderColor: "var(--border)" }}
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (idx === data.sections.length - 1) return;
                            const copy = [...data.sections];
                            const [item] = copy.splice(idx, 1);
                            copy.splice(idx + 1, 0, item);
                            setData({ ...data, sections: copy });
                          }}
                          className="rounded-lg border p-1.5"
                          style={{ borderColor: "var(--border)" }}
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "seo" && (
            <div className="space-y-6">
              <div className="rounded-3xl border p-6" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-[var(--brand)]" />
                  <h3 className="font-display text-xl font-extrabold">SEO Metadata</h3>
                </div>
                <div className="mt-4 grid gap-4">
                  <input className={inputCls} style={{ borderColor: "var(--border)" }} value={data.seo.defaultTitle} onChange={(e) => setData({ ...data, seo: { ...data.seo, defaultTitle: e.target.value } })} placeholder="Default title" />
                  <textarea rows={2} className={inputCls} style={{ borderColor: "var(--border)" }} value={data.seo.description} onChange={(e) => setData({ ...data, seo: { ...data.seo, description: e.target.value } })} placeholder="Meta description" />
                  <div className="flex flex-wrap items-center gap-3">
                    <input className={`${inputCls} max-w-md`} style={{ borderColor: "var(--border)" }} value={data.seo.ogImageUrl} onChange={(e) => setData({ ...data, seo: { ...data.seo, ogImageUrl: e.target.value } })} placeholder="Open Graph Image URL" />
                    <FileUploadButton folder="seo" accept="image/*" label="Upload OG Image" onUploaded={(url) => setData({ ...data, seo: { ...data.seo, ogImageUrl: url } })} />
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={data.seo.allowIndexing} onChange={(e) => setData({ ...data, seo: { ...data.seo, allowIndexing: e.target.checked } })} />
                    Allow Search Engine Indexing (robots.txt)
                  </label>
                </div>
              </div>

              <div className="rounded-3xl border p-6 space-y-4" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
                <h3 className="font-display text-xl font-extrabold">Website Settings & Backup</h3>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={data.settings.maintenanceMode} onChange={(e) => setData({ ...data, settings: { ...data.settings, maintenanceMode: e.target.checked } })} />
                  Enable Maintenance Mode
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={data.settings.analyticsEnabled} onChange={(e) => setData({ ...data, settings: { ...data.settings, analyticsEnabled: e.target.checked } })} />
                  Enable Privacy-Friendly Visit Counter
                </label>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a href="/api/admin/backup" className="btn-pill btn-outline py-2">
                    <Download className="h-4 w-4" /> Export JSON Backup
                  </a>
                  <label className="btn-pill btn-brand cursor-pointer py-2">
                    <Upload className="h-4 w-4" /> Import / Restore JSON
                    <input type="file" accept=".json" className="hidden" onChange={handleRestoreBackup} />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "inbox" && (
            <div className="space-y-4">
              <h3 className="font-display text-xl font-extrabold">
                Contact Submissions ({data.messages.length})
              </h3>
              {data.messages.length === 0 ? (
                <div className="rounded-3xl border p-10 text-center text-sm opacity-65" style={{ borderColor: "var(--border)" }}>
                  No messages yet.
                </div>
              ) : (
                data.messages.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-3xl border p-5"
                    style={{
                      background: m.read ? "var(--bg-raised)" : "color-mix(in srgb, var(--brand) 8%, var(--bg-raised))",
                      borderColor: m.read ? "var(--border)" : "var(--brand)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <strong className="font-display">{m.name}</strong>{" "}
                        <span className="text-xs opacity-65">({m.email})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await fetch("/api/admin/messages", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ id: m.id, read: !m.read }),
                            });
                            if (res.ok) {
                              const json = (await res.json()) as { messages: SiteData["messages"] };
                              setData({ ...data, messages: json.messages });
                            }
                          }}
                          className="rounded-full border px-3 py-1 text-xs"
                          style={{ borderColor: "var(--border)" }}
                        >
                          {m.read ? "Mark unread" : "Mark read"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            confirmDelete(`message from "${m.name}"`, async () => {
                              const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(m.id)}`, { method: "DELETE" });
                              if (res.ok) {
                                const json = (await res.json()) as { messages: SiteData["messages"] };
                                setData({ ...data, messages: json.messages });
                              }
                            })
                          }
                          className="text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    {m.subject && <p className="mt-1 text-sm font-medium">{m.subject}</p>}
                    <p className="mt-2 whitespace-pre-wrap text-sm opacity-85">{m.message}</p>
                    <p className="mt-2 text-[11px] opacity-50">{new Date(m.createdAt).toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>

      {/* Confirmation Modal */}
      {confirmState && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border p-6 shadow-2xl" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
            <h4 className="font-display text-lg font-bold">Confirm Delete</h4>
            <p className="mt-2 text-sm opacity-75">
              Remove {confirmState.label}? Remember to click &ldquo;Save &amp; Publish&rdquo; afterwards.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmState(null)} className="btn-pill btn-outline py-2">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmState.action();
                  setConfirmState(null);
                }}
                className="btn-pill bg-red-600 py-2 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
