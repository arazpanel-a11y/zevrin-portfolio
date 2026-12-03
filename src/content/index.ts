import { z } from "zod";
import profileData from "./data/profile.json";
import experienceData from "./data/experience.json";
import educationData from "./data/education.json";
import skillsData from "./data/skills.json";
import projectsData from "./data/projects.json";
import caseStudiesData from "./data/case-studies.json";
import socialLinksData from "./data/social-links.json";
import resumesData from "./data/resumes.json";
import {
  CaseStudySchema,
  EducationSchema,
  ExperienceSchema,
  ProfileSchema,
  ProjectSchema,
  ResumeSchema,
  SkillSchema,
  SocialLinkSchema,
} from "./schemas";

// Every content file is validated at the boundary. Empty arrays are intentional
// until verified personal information and work samples are supplied.
export const profile = ProfileSchema.parse(profileData);
export const experiences = z.array(ExperienceSchema).parse(experienceData);
export const education = z.array(EducationSchema).parse(educationData);
export const skills = z.array(SkillSchema).parse(skillsData);
export const projects = z.array(ProjectSchema).parse(projectsData);
export const caseStudies = z.array(CaseStudySchema).parse(caseStudiesData);
export const socialLinks = z.array(SocialLinkSchema).parse(socialLinksData);
export const resumes = z.array(ResumeSchema).parse(resumesData);
