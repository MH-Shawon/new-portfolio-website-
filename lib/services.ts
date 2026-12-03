import { profile, siteSettings } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { education } from "@/data/education";
import { skillGroups, skillsExtra } from "@/data/skills";
import { socialLinks } from "@/data/social";
import { blogPosts } from "@/data/blog";
import type { Project } from "@/types/project";

// Async service layer mirroring the source site's get*() functions.
// They read the static data files; in Phase 2 the bodies become
// fetch('/api/...') calls without touching the UI.
const delay = <T>(v: T): Promise<T> => Promise.resolve(v);

export async function getProfile() {
  return delay(profile);
}

export async function getSiteSettings() {
  return delay(siteSettings);
}

export async function getProjects(): Promise<Project[]> {
  return delay(projects);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return delay(projects.slice(0, 3));
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return delay(projects.find((p) => p.slug === slug));
}

export async function getSkills() {
  return delay(skillGroups);
}

export async function getSkillsExtra() {
  return delay(skillsExtra);
}

export async function getExperiences() {
  return delay(experiences);
}

export async function getSocialLinks() {
  return delay(socialLinks);
}

export async function getEducation() {
  return delay(education);
}

export async function getCertifications() {
  return delay(education);
}

export async function getBlogPosts() {
  return delay(blogPosts);
}
