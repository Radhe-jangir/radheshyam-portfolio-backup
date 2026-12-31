"use client";

import React from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { FileUploadButton } from "./FileUploadButton";
import type {
  BlogPost,
  CertificateItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ProjectStatus,
  SiteData,
  SkillCategory,
  SkillItem,
} from "@/lib/types";

const inputCls =
  "w-full rounded-xl border bg-[var(--bg)] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--brand)]";

function moveItem<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export function ProfileEditor({
  data,
  onChange,
}: {
  data: SiteData;
  onChange: (next: SiteData) => void;
}) {
  const p = data.profile;
  const setP = (patch: Partial<SiteData["profile"]>) =>
    onChange({ ...data, profile: { ...p, ...patch } });

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border p-6" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
        <h3 className="font-display text-xl font-extrabold">Identity & Hero</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Full Name</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.fullName} onChange={(e) => setP({ fullName: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Brand Name</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.brand} onChange={(e) => setP({ brand: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Brand Handle</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.brandHandle} onChange={(e) => setP({ brandHandle: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Mascot Letter (1 char)</label>
            <input maxLength={1} className={inputCls} style={{ borderColor: "var(--border)" }} value={p.mascotLetter} onChange={(e) => setP({ mascotLetter: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium opacity-70">Primary Role</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.role} onChange={(e) => setP({ role: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Hero Eyebrow</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.heroEyebrow} onChange={(e) => setP({ heroEyebrow: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Vertical Side Tag</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.verticalTag} onChange={(e) => setP({ verticalTag: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Headline (Bold Start)</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.headlineStart} onChange={(e) => setP({ headlineStart: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Headline (Light Span)</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.headlineLight} onChange={(e) => setP({ headlineLight: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium opacity-70">Headline (Bold End)</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.headlineEnd} onChange={(e) => setP({ headlineEnd: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium opacity-70">Subheadline</label>
            <textarea rows={3} className={inputCls} style={{ borderColor: "var(--border)" }} value={p.subheadline} onChange={(e) => setP({ subheadline: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium opacity-70">Bio Paragraphs (separated by blank lines)</label>
            <textarea
              rows={5}
              className={inputCls}
              style={{ borderColor: "var(--border)" }}
              value={p.bioParagraphs.join("\n\n")}
              onChange={(e) =>
                setP({
                  bioParagraphs: e.target.value
                    .split(/\n\s*\n/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
        </div>
      </div>

      <div className="rounded-3xl border p-6" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
        <h3 className="font-display text-xl font-extrabold">Media, Resume & Contact</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Profile / Portrait Photo URL</label>
            <div className="flex flex-wrap gap-2">
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.portraitUrl} onChange={(e) => setP({ portraitUrl: e.target.value })} placeholder="/uploads/profile/..." />
              <FileUploadButton folder="profile" accept="image/*" label="Upload Photo" onUploaded={(url) => setP({ portraitUrl: url })} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Resume / CV PDF URL</label>
            <div className="flex flex-wrap gap-2">
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.resumeUrl} onChange={(e) => setP({ resumeUrl: e.target.value })} placeholder="/uploads/resume/..." />
              <FileUploadButton folder="resume" accept=".pdf" label="Upload PDF" onUploaded={(url) => setP({ resumeUrl: url })} />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Location</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.location} onChange={(e) => setP({ location: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Availability Text</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.availabilityText} onChange={(e) => setP({ availabilityText: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Professional Email</label>
            <input type="email" className={inputCls} style={{ borderColor: "var(--border)" }} value={p.email} onChange={(e) => setP({ email: e.target.value })} placeholder="Leave empty until ready" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">WhatsApp (digits incl. country code)</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.whatsapp} onChange={(e) => setP({ whatsapp: e.target.value })} placeholder="Optional" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">GitHub URL</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.github} onChange={(e) => setP({ github: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">LinkedIn URL</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.linkedin} onChange={(e) => setP({ linkedin: e.target.value })} placeholder="Add verified URL" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium opacity-70">Instagram URL</label>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={p.instagram} onChange={(e) => setP({ instagram: e.target.value })} placeholder="Optional" />
          </div>
          <div className="flex items-center gap-3 pt-5">
            <input
              id="avail-toggle"
              type="checkbox"
              checked={p.availableForWork}
              onChange={(e) => setP({ availableForWork: e.target.checked })}
              className="h-4 w-4 accent-[var(--brand)]"
            />
            <label htmlFor="avail-toggle" className="text-sm font-medium">
              Show as Available for Opportunities
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsEditor({
  data,
  onChange,
  onConfirmDelete,
}: {
  data: SiteData;
  onChange: (next: SiteData) => void;
  onConfirmDelete: (label: string, action: () => void) => void;
}) {
  const projects = [...data.projects].sort((a, b) => a.order - b.order);

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    onChange({
      ...data,
      projects: data.projects.map((pr) => (pr.id === id ? { ...pr, ...patch } : pr)),
    });
  };

  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      slug: `project-${Date.now()}`,
      title: "New Project",
      tagline: "",
      category: "Data Analytics",
      status: "Ongoing",
      featured: false,
      published: false,
      order: projects.length + 1,
      summary: "Describe what this project solves.",
      problem: "",
      solution: "",
      outcomes: [],
      stack: ["Python"],
      githubUrl: "",
      liveUrl: "",
      thumbnailUrl: "",
      screenshots: [],
      year: String(new Date().getFullYear()),
      company: "Personal Project",
      accentColor: "#3f8fd6",
    };
    onChange({ ...data, projects: [newProj, ...data.projects] });
  };

  const reorder = (idx: number, dir: -1 | 1) => {
    const next = moveItem(projects, idx, idx + dir).map((pr, i) => ({
      ...pr,
      order: i + 1,
    }));
    onChange({ ...data, projects: next });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-extrabold">Projects ({projects.length})</h3>
        <button type="button" onClick={addProject} className="btn-pill btn-brand py-2">
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>

      {projects.map((pr, idx) => (
        <div
          key={pr.id}
          className="rounded-3xl border p-5"
          style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono-label text-xs opacity-50">
                #{String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg font-bold">{pr.title}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1.5 text-xs">
                <input
                  type="checkbox"
                  checked={pr.published}
                  onChange={(e) => updateProject(pr.id, { published: e.target.checked })}
                />
                Published
              </label>
              <label className="flex items-center gap-1.5 text-xs">
                <input
                  type="checkbox"
                  checked={pr.featured}
                  onChange={(e) => updateProject(pr.id, { featured: e.target.checked })}
                />
                Featured
              </label>
              <button type="button" onClick={() => reorder(idx, -1)} className="rounded-lg border p-1.5" style={{ borderColor: "var(--border)" }} aria-label="Move up">
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => reorder(idx, 1)} className="rounded-lg border p-1.5" style={{ borderColor: "var(--border)" }} aria-label="Move down">
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onConfirmDelete(`project "${pr.title}"`, () =>
                    onChange({
                      ...data,
                      projects: data.projects.filter((item) => item.id !== pr.id),
                    }),
                  )
                }
                className="rounded-lg border border-red-500/30 p-1.5 text-red-500 hover:bg-red-500/10"
                aria-label="Delete project"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={pr.title} onChange={(e) => updateProject(pr.id, { title: e.target.value })} placeholder="Title" />
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={pr.slug} onChange={(e) => updateProject(pr.id, { slug: e.target.value })} placeholder="slug" />
            <select
              className={inputCls}
              style={{ borderColor: "var(--border)" }}
              value={pr.status}
              onChange={(e) => updateProject(pr.id, { status: e.target.value as ProjectStatus })}
            >
              <option value="Developed">Developed</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Live / Ongoing">Live / Ongoing</option>
              <option value="Concept / Development">Concept / Development</option>
              <option value="Concept">Concept</option>
            </select>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={pr.category} onChange={(e) => updateProject(pr.id, { category: e.target.value })} placeholder="Category" />
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={pr.githubUrl} onChange={(e) => updateProject(pr.id, { githubUrl: e.target.value })} placeholder="GitHub URL" />
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={pr.liveUrl} onChange={(e) => updateProject(pr.id, { liveUrl: e.target.value })} placeholder="Live Demo URL" />
            <div className="md:col-span-3">
              <textarea rows={2} className={inputCls} style={{ borderColor: "var(--border)" }} value={pr.summary} onChange={(e) => updateProject(pr.id, { summary: e.target.value })} placeholder="Summary" />
            </div>
            <div className="md:col-span-2">
              <input
                className={inputCls}
                style={{ borderColor: "var(--border)" }}
                value={pr.stack.join(", ")}
                onChange={(e) =>
                  updateProject(pr.id, {
                    stack: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="Tech stack (comma separated)"
              />
            </div>
            <div className="flex items-center gap-2">
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={pr.thumbnailUrl} onChange={(e) => updateProject(pr.id, { thumbnailUrl: e.target.value })} placeholder="Thumbnail URL" />
              <FileUploadButton folder="projects" accept="image/*" label="Upload" onUploaded={(url) => updateProject(pr.id, { thumbnailUrl: url })} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ExperienceEducationEditor({
  data,
  onChange,
  onConfirmDelete,
}: {
  data: SiteData;
  onChange: (next: SiteData) => void;
  onConfirmDelete: (label: string, action: () => void) => void;
}) {
  const updateExp = (id: string, patch: Partial<ExperienceItem>) => {
    onChange({
      ...data,
      experience: data.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    });
  };

  const updateEdu = (id: string, patch: Partial<EducationItem>) => {
    onChange({
      ...data,
      education: data.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    });
  };

  const addExp = () => {
    const item: ExperienceItem = {
      id: `exp-${Date.now()}`,
      organization: "Organization",
      role: "Role",
      location: "Remote",
      startDate: "2026",
      endDate: "",
      status: "Ongoing",
      summary: "",
      bullets: [],
      achievement: "",
      certificateUrl: "",
      offerLetterUrl: "",
      stack: [],
      published: true,
      order: data.experience.length + 1,
    };
    onChange({ ...data, experience: [...data.experience, item] });
  };

  const addEdu = () => {
    const item: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: "Institution",
      degree: "Degree",
      field: "",
      location: "",
      period: "",
      status: "Completed",
      score: "",
      notes: "",
      order: data.education.length + 1,
    };
    onChange({ ...data, education: [...data.education, item] });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-extrabold">Experience ({data.experience.length})</h3>
          <button type="button" onClick={addExp} className="btn-pill btn-brand py-2">
            <Plus className="h-4 w-4" /> Add Experience
          </button>
        </div>

        {data.experience.map((exp) => (
          <div key={exp.id} className="rounded-3xl border p-5" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
            <div className="mb-3 flex items-center justify-between">
              <strong className="font-display text-lg">{exp.organization} — {exp.role}</strong>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 text-xs">
                  <input type="checkbox" checked={exp.published} onChange={(e) => updateExp(exp.id, { published: e.target.checked })} />
                  Published
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onConfirmDelete(`experience "${exp.organization}"`, () =>
                      onChange({ ...data, experience: data.experience.filter((x) => x.id !== exp.id) }),
                    )
                  }
                  className="text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={exp.organization} onChange={(e) => updateExp(exp.id, { organization: e.target.value })} placeholder="Organization" />
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={exp.role} onChange={(e) => updateExp(exp.id, { role: e.target.value })} placeholder="Role" />
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={exp.startDate} onChange={(e) => updateExp(exp.id, { startDate: e.target.value })} placeholder="Start date" />
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={exp.endDate} onChange={(e) => updateExp(exp.id, { endDate: e.target.value })} placeholder="End date" />
              <div className="flex items-center gap-2 md:col-span-2">
                <input className={inputCls} style={{ borderColor: "var(--border)" }} value={exp.certificateUrl} onChange={(e) => updateExp(exp.id, { certificateUrl: e.target.value })} placeholder="Certificate URL" />
                <FileUploadButton folder="certificates" label="Upload Cert" onUploaded={(url) => updateExp(exp.id, { certificateUrl: url })} />
              </div>
              <div className="md:col-span-3">
                <textarea rows={2} className={inputCls} style={{ borderColor: "var(--border)" }} value={exp.summary} onChange={(e) => updateExp(exp.id, { summary: e.target.value })} placeholder="Summary" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-extrabold">Education ({data.education.length})</h3>
          <button type="button" onClick={addEdu} className="btn-pill btn-brand py-2">
            <Plus className="h-4 w-4" /> Add Education
          </button>
        </div>
        {data.education.map((ed) => (
          <div key={ed.id} className="rounded-3xl border p-5" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
            <div className="mb-3 flex items-center justify-between">
              <strong className="font-display">{ed.institution}</strong>
              <button
                type="button"
                onClick={() =>
                  onConfirmDelete(`education "${ed.institution}"`, () =>
                    onChange({ ...data, education: data.education.filter((x) => x.id !== ed.id) }),
                  )
                }
                className="text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={ed.institution} onChange={(e) => updateEdu(ed.id, { institution: e.target.value })} placeholder="Institution" />
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={ed.degree} onChange={(e) => updateEdu(ed.id, { degree: e.target.value })} placeholder="Degree" />
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={ed.score} onChange={(e) => updateEdu(ed.id, { score: e.target.value })} placeholder="Percentage / GPA" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsEditor({
  data,
  onChange,
  onConfirmDelete,
}: {
  data: SiteData;
  onChange: (next: SiteData) => void;
  onConfirmDelete: (label: string, action: () => void) => void;
}) {
  const skills = [...data.skills].sort((a, b) => a.order - b.order);

  const updateSkill = (id: string, patch: Partial<SkillItem>) => {
    onChange({
      ...data,
      skills: data.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  };

  const addSkill = () => {
    onChange({
      ...data,
      skills: [
        ...data.skills,
        {
          id: `sk-${Date.now()}`,
          name: "New Skill",
          category: "Data Analytics",
          proficiencyLabel: "Working Knowledge",
          proficiencyValue: 65,
          published: true,
          order: skills.length + 1,
        },
      ],
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-extrabold">Skills ({skills.length})</h3>
        <button type="button" onClick={addSkill} className="btn-pill btn-brand py-2">
          <Plus className="h-4 w-4" /> Add Skill
        </button>
      </div>

      <div className="space-y-2.5">
        {skills.map((sk) => (
          <div
            key={sk.id}
            className="grid items-center gap-3 rounded-2xl border p-3.5 md:grid-cols-12"
            style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
          >
            <input className={`${inputCls} md:col-span-3`} style={{ borderColor: "var(--border)" }} value={sk.name} onChange={(e) => updateSkill(sk.id, { name: e.target.value })} />
            <select className={`${inputCls} md:col-span-3`} style={{ borderColor: "var(--border)" }} value={sk.category} onChange={(e) => updateSkill(sk.id, { category: e.target.value as SkillCategory })}>
              <option value="Data Analytics">Data Analytics</option>
              <option value="AI & Machine Learning">AI & Machine Learning</option>
              <option value="Full-Stack Development">Full-Stack Development</option>
              <option value="Tools & Platforms">Tools & Platforms</option>
            </select>
            <input className={`${inputCls} md:col-span-2`} style={{ borderColor: "var(--border)" }} value={sk.proficiencyLabel} onChange={(e) => updateSkill(sk.id, { proficiencyLabel: e.target.value })} />
            <div className="flex items-center gap-2 md:col-span-2">
              <input
                type="range"
                min={10}
                max={95}
                value={sk.proficiencyValue}
                onChange={(e) => updateSkill(sk.id, { proficiencyValue: Number(e.target.value) })}
                className="w-full accent-[var(--brand)]"
              />
              <span className="w-8 text-xs font-mono-label">{sk.proficiencyValue}</span>
            </div>
            <div className="flex items-center justify-end gap-2 md:col-span-2">
              <input type="checkbox" checked={sk.published} onChange={(e) => updateSkill(sk.id, { published: e.target.checked })} title="Published" />
              <button
                type="button"
                onClick={() =>
                  onConfirmDelete(`skill "${sk.name}"`, () =>
                    onChange({ ...data, skills: data.skills.filter((s) => s.id !== sk.id) }),
                  )
                }
                className="text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CertificatesEditor({
  data,
  onChange,
  onConfirmDelete,
}: {
  data: SiteData;
  onChange: (next: SiteData) => void;
  onConfirmDelete: (label: string, action: () => void) => void;
}) {
  const updateCert = (id: string, patch: Partial<CertificateItem>) => {
    onChange({
      ...data,
      certificates: data.certificates.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    });
  };

  const addCert = () => {
    onChange({
      ...data,
      certificates: [
        ...data.certificates,
        {
          id: `cert-${Date.now()}`,
          title: "New Certificate",
          issuer: "",
          category: "AI & ML",
          issueDate: "",
          credentialUrl: "",
          fileUrl: "",
          status: "Pending Upload",
          published: false,
          order: data.certificates.length + 1,
        },
      ],
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-xl font-extrabold">Certificates ({data.certificates.length})</h3>
          <p className="text-xs opacity-65">Only published certificates with an uploaded file display publicly.</p>
        </div>
        <button type="button" onClick={addCert} className="btn-pill btn-brand py-2">
          <Plus className="h-4 w-4" /> Add Certificate
        </button>
      </div>

      {data.certificates.map((c) => (
        <div key={c.id} className="rounded-3xl border p-5" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
          <div className="mb-3 flex items-center justify-between gap-2">
            <strong className="font-display">{c.title}</strong>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs">
                <input type="checkbox" checked={c.published} onChange={(e) => updateCert(c.id, { published: e.target.checked })} />
                Published
              </label>
              <button
                type="button"
                onClick={() =>
                  onConfirmDelete(`certificate "${c.title}"`, () =>
                    onChange({ ...data, certificates: data.certificates.filter((x) => x.id !== c.id) }),
                  )
                }
                className="text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={c.title} onChange={(e) => updateCert(c.id, { title: e.target.value })} placeholder="Title" />
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={c.issuer} onChange={(e) => updateCert(c.id, { issuer: e.target.value })} placeholder="Issuer" />
            <select className={inputCls} style={{ borderColor: "var(--border)" }} value={c.status} onChange={(e) => updateCert(c.id, { status: e.target.value as CertificateItem["status"] })}>
              <option value="Pending Upload">Pending Upload</option>
              <option value="In Progress">In Progress</option>
              <option value="Uploaded">Uploaded</option>
            </select>
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={c.credentialUrl} onChange={(e) => updateCert(c.id, { credentialUrl: e.target.value })} placeholder="Verification link (optional)" />
            <div className="flex items-center gap-2 md:col-span-2">
              <input className={inputCls} style={{ borderColor: "var(--border)" }} value={c.fileUrl} onChange={(e) => updateCert(c.id, { fileUrl: e.target.value })} placeholder="File URL" />
              <FileUploadButton
                folder="certificates"
                accept="image/*,.pdf"
                label="Upload File"
                onUploaded={(url) => updateCert(c.id, { fileUrl: url, status: "Uploaded", published: true })}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function BlogEditor({
  data,
  onChange,
  onConfirmDelete,
}: {
  data: SiteData;
  onChange: (next: SiteData) => void;
  onConfirmDelete: (label: string, action: () => void) => void;
}) {
  const updatePost = (id: string, patch: Partial<BlogPost>) => {
    onChange({
      ...data,
      blogPosts: data.blogPosts.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    });
  };

  const addPost = () => {
    onChange({
      ...data,
      blogPosts: [
        {
          id: `post-${Date.now()}`,
          slug: `post-${Date.now()}`,
          title: "Untitled Post",
          excerpt: "Short summary...",
          content: "Write your post here...",
          date: new Date().toISOString().slice(0, 10),
          readTime: "4 min read",
          tags: ["Data Analytics"],
          published: false,
        },
        ...data.blogPosts,
      ],
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-extrabold">Blog Posts ({data.blogPosts.length})</h3>
        <button type="button" onClick={addPost} className="btn-pill btn-brand py-2">
          <Plus className="h-4 w-4" /> New Post
        </button>
      </div>
      {data.blogPosts.length === 0 && (
        <p className="rounded-2xl border p-6 text-sm opacity-70" style={{ borderColor: "var(--border)" }}>
          No blog posts yet. Click &ldquo;New Post&rdquo; to publish your first article.
        </p>
      )}
      {data.blogPosts.map((post) => (
        <div key={post.id} className="space-y-3 rounded-3xl border p-5" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
          <div className="flex items-center justify-between">
            <strong className="font-display">{post.title}</strong>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs">
                <input type="checkbox" checked={post.published} onChange={(e) => updatePost(post.id, { published: e.target.checked })} />
                Published
              </label>
              <button
                type="button"
                onClick={() =>
                  onConfirmDelete(`post "${post.title}"`, () =>
                    onChange({ ...data, blogPosts: data.blogPosts.filter((b) => b.id !== post.id) }),
                  )
                }
                className="text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={post.title} onChange={(e) => updatePost(post.id, { title: e.target.value })} placeholder="Title" />
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={post.slug} onChange={(e) => updatePost(post.id, { slug: e.target.value })} placeholder="slug" />
            <input className={inputCls} style={{ borderColor: "var(--border)" }} value={post.readTime} onChange={(e) => updatePost(post.id, { readTime: e.target.value })} placeholder="Read time" />
          </div>
          <input className={inputCls} style={{ borderColor: "var(--border)" }} value={post.excerpt} onChange={(e) => updatePost(post.id, { excerpt: e.target.value })} placeholder="Excerpt" />
          <textarea rows={5} className={inputCls} style={{ borderColor: "var(--border)" }} value={post.content} onChange={(e) => updatePost(post.id, { content: e.target.value })} placeholder="Article body..." />
        </div>
      ))}
    </div>
  );
}
