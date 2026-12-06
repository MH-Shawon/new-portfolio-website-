export interface BlogPost {
  slug: string;
  title: string;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  date?: string;
  readTime?: string;
  status?: "draft" | "published";
}
