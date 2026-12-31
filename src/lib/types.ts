export type ProjectStatus =
  | "Developed"
  | "Ongoing"
  | "Live / Ongoing"
  | "Concept"
  | "Concept / Development";

export type SkillCategory =
  | "Data Analytics"
  | "AI & Machine Learning"
  | "Full-Stack Development"
  | "Tools & Platforms";

export type SectionKey =
  | "hero"
  | "depth"
  | "about"
  | "work"
  | "experience"
  | "numbers"
  | "skills"
  | "hire"
  | "contact";

export interface ProfileData {
  fullName: string;
  brand: string;
  brandHandle: string;
  mascotLetter: string;
  role: string;
  roleShort: string;
  verticalTag: string;
  heroEyebrow: string;
  headlineStart: string;
  headlineLight: string;
  headlineEnd: string;
  subheadline: string;
  depthStatement: string;
  aboutLeadStart: string;
  aboutLeadAccent: string;
  bioParagraphs: string[];
  location: string;
  timezone: string;
  availabilityText: string;
  availableForWork: boolean;
  portraitUrl: string;
  resumeUrl: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  instagram: string;
  medium: string;
  portfolioDomain: string;
  logoUrl: string;
  faviconUrl: string;
}

export interface AppearanceData {
  defaultTheme: "light" | "dark";
  accentLight: string;
  accentDark: string;
  accentStrong: string;
  sunColor: string;
  heroFrom: string;
  heroMid: string;
  heroTo: string;
  enableClouds: boolean;
  enableParticles: boolean;
  enableCustomCursor: boolean;
  enableIntroLoader: boolean;
  enableSounds: boolean;
  enableMusic: boolean;
  showHandwrittenNotes: boolean;
  fontDisplay: string;
  fontBody: string;
}

export interface SeoData {
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  ogImageUrl: string;
  allowIndexing: boolean;
  keywords: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  visible: boolean;
}

export interface SectionConfig {
  key: SectionKey;
  label: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  note?: string;
  visible: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline?: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  order: number;
  summary: string;
  problem: string;
  solution: string;
  outcomes: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string;
  thumbnailUrl: string;
  screenshots: string[];
  year: string;
  company: string;
  accentColor: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  status: "Ongoing" | "Completed" | "Program";
  summary: string;
  bullets: string[];
  achievement: string;
  certificateUrl: string;
  offerLetterUrl: string;
  stack: string[];
  published: boolean;
  order: number;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  proficiencyLabel: string;
  proficiencyValue: number;
  published: boolean;
  order: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  period: string;
  status: string;
  score: string;
  notes: string;
  order: number;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  issueDate: string;
  credentialUrl: string;
  fileUrl: string;
  status: "Uploaded" | "Pending Upload" | "In Progress";
  published: boolean;
  order: number;
}

export interface ServiceItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  theme: "sky" | "white" | "ink";
  deliverables: string[];
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  published: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  published: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface WebsiteSettings {
  maintenanceMode: boolean;
  maintenanceMessage: string;
  analyticsEnabled: boolean;
}

export interface AnalyticsData {
  totalVisits: number;
  dailyVisits: { date: string; count: number }[];
}

export interface SiteData {
  version: number;
  updatedAt: string;
  profile: ProfileData;
  appearance: AppearanceData;
  seo: SeoData;
  navigation: NavItem[];
  footerLinks: NavItem[];
  sections: SectionConfig[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skills: SkillItem[];
  education: EducationItem[];
  certificates: CertificateItem[];
  services: ServiceItem[];
  processSteps: ProcessStep[];
  testimonials: TestimonialItem[];
  blogPosts: BlogPost[];
  messages: ContactMessage[];
  settings: WebsiteSettings;
  analytics: AnalyticsData;
}
