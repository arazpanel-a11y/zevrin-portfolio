import { z } from "zod";

export const LocaleSchema = z.enum(["fa", "en"]);
export const LocalizedTextSchema = z.object({
  fa: z.string().default(""),
  en: z.string().default(""),
});

const MonthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Use YYYY-MM format");
const SlugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const ProfileSchema = z.object({
  displayName: z.string().min(1),
  headline: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  biography: LocalizedTextSchema,
  email: z.email().optional(),
  avatar: z.string().optional(),
});

export const ExperienceSchema = z.object({
  id: z.string().min(1),
  role: LocalizedTextSchema,
  organization: z.string().min(1),
  location: LocalizedTextSchema.optional(),
  startDate: MonthSchema,
  endDate: MonthSchema.optional(),
  current: z.boolean().default(false),
  description: LocalizedTextSchema,
  highlights: z.array(LocalizedTextSchema).default([]),
  relatedProjectSlugs: z.array(SlugSchema).default([]),
});

export const EducationSchema = z.object({
  id: z.string().min(1),
  institution: z.string().min(1),
  qualification: LocalizedTextSchema,
  field: LocalizedTextSchema,
  startDate: MonthSchema.optional(),
  endDate: MonthSchema.optional(),
  description: LocalizedTextSchema.optional(),
});

export const SkillSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: z.enum(["frontend", "backend", "design", "database", "tooling", "other"]),
  description: LocalizedTextSchema.optional(),
  evidence: z.array(z.string()).default([]),
  relatedProjectSlugs: z.array(SlugSchema).default([]),
});

export const ProjectSchema = z.object({
  slug: SlugSchema,
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  category: z.string().min(1),
  technologies: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  status: z.enum(["published", "draft"]).default("draft"),
  coverImage: z.string().optional(),
  links: z.object({
    demo: z.url().optional(),
    github: z.url().optional(),
  }).optional(),
  year: z.number().int().min(1990).max(2100).optional(),
});

export const CaseStudySchema = z.object({
  projectSlug: SlugSchema,
  introduction: LocalizedTextSchema,
  problem: LocalizedTextSchema,
  goal: LocalizedTextSchema,
  role: LocalizedTextSchema,
  solution: LocalizedTextSchema,
  architecture: LocalizedTextSchema,
  challenges: z.array(LocalizedTextSchema).default([]),
  process: z.array(LocalizedTextSchema).default([]),
  outcomes: z.array(LocalizedTextSchema).default([]),
  gallery: z.array(z.object({ src: z.string(), alt: LocalizedTextSchema })).default([]),
});

export const SocialLinkSchema = z.object({
  platform: z.enum(["github", "linkedin", "website", "email", "other"]),
  label: z.string().min(1),
  url: z.url(),
});

export const ResumeSchema = z.object({
  locale: LocaleSchema,
  filePath: z.string().startsWith("/"),
  fileName: z.string().min(1),
  updatedAt: z.string().optional(),
});

export const BlogFrontmatterSchema = z.object({
  slug: SlugSchema,
  translationGroupId: z.string().min(1),
  locale: LocaleSchema,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  publishedAt: z.iso.datetime().optional(),
  updatedAt: z.iso.datetime().optional(),
  draft: z.boolean().default(true),
  coverImage: z.string().optional(),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Education = z.infer<typeof EducationSchema>;
export type Skill = z.infer<typeof SkillSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type CaseStudy = z.infer<typeof CaseStudySchema>;
export type SocialLink = z.infer<typeof SocialLinkSchema>;
export type ResumeFile = z.infer<typeof ResumeSchema>;
export type BlogFrontmatter = z.infer<typeof BlogFrontmatterSchema>;
