import type { Project } from "@/types/project";

// Dashboard-side shapes. They match the backend API (portfolio-backend
// Prisma models) field-for-field. The frontend Project type is narrower
// (slug is a 3-value union, status only "Published"), so the dashboard
// uses these looser types — new projects can have any slug and a
// "Draft" status.
export type DashboardProject = Omit<Project, "slug" | "status" | "githubUrl"> & {
  slug: string;
  status: "Published" | "Draft";
  githubUrl: string;
};

export interface DashboardPost {
  id: string;
  slug: string;
  title: string;
  excerpt?: string | null;
  content: string;
  coverImage?: string | null;
  date?: string | null;
  readTime?: string | null;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export interface CvInfo {
  fileName: string;
  fileUrl: string;
  uploadedAt: string | null;
  demo?: boolean;
}
