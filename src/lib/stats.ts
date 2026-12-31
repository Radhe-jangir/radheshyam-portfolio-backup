import type { SiteData } from "./types";

export interface DynamicStats {
  publishedProjects: number;
  totalProjects: number;
  publishedSkills: number;
  publishedExperience: number;
  uploadedCertificates: number;
  educationCount: number;
  completedProjects: number;
  ongoingProjects: number;
  conceptProjects: number;
}

export function computeDynamicStats(
  data: Pick<SiteData, "projects" | "skills" | "experience" | "certificates" | "education">,
): DynamicStats {
  const publishedProjectsList = data.projects.filter((p) => p.published);
  const completedProjects = publishedProjectsList.filter((p) => p.status === "Developed").length;
  const ongoingProjects = publishedProjectsList.filter(
    (p) => p.status === "Ongoing" || p.status === "Live / Ongoing",
  ).length;
  const conceptProjects = publishedProjectsList.filter(
    (p) => p.status === "Concept" || p.status === "Concept / Development",
  ).length;

  return {
    publishedProjects: publishedProjectsList.length,
    totalProjects: data.projects.length,
    publishedSkills: data.skills.filter((s) => s.published).length,
    publishedExperience: data.experience.filter((e) => e.published).length,
    uploadedCertificates: data.certificates.filter((c) => c.published && Boolean(c.fileUrl)).length,
    educationCount: data.education.length,
    completedProjects,
    ongoingProjects,
    conceptProjects,
  };
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
