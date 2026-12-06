import Link from "next/link";
import BlogContent from "./BlogContent";
import { getHeadings } from "@/lib/blog-md";

// One shared renderer for a blog post: the public /blog/[slug] page
// and the live preview in the dashboard editor both use this, so what
// he writes is exactly what appears publicly.
export interface BlogPostViewData {
  title: string;
  excerpt?: string | null;
  date?: string | null;
  readTime?: string | null;
  content?: string;
}

export default function BlogPostView({
  post,
  showBackLink = true,
}: {
  post: BlogPostViewData;
  showBackLink?: boolean;
}) {
  const headings = getHeadings(post.content ?? "");
  const meta = [post.date, post.readTime].filter(Boolean).join(" · ");
  return (
    <article className="blog-post">
      {showBackLink && (
        <p className="blog-back">
          <Link href="/blog">Blog</Link>
        </p>
      )}
      <h1>{post.title.trim() || "Untitled post"}</h1>
      {meta && <p className="blog-post-meta">{meta}</p>}
      {post.excerpt && <p className="blog-post-excerpt">{post.excerpt}</p>}
      {headings.length > 0 && (
        <div className="blog-toc">
          <p>On this page</p>
          <ul>
            {headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`}>{h.text}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <BlogContent content={post.content || ""} />
    </article>
  );
}
