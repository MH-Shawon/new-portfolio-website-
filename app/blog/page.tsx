import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/services";
import BlogListItem from "@/components/BlogListItem";

export const metadata: Metadata = {
  title: "Blog — Md Mohsin Hossain",
  description:
    "Notes on full-stack development, testing and lessons from real projects.",
};

// Reads the live backend (no-store fetch) — renders per request, see
// the same note on the home page (Next 16 Cache Components).
export const instant = false;

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <main>
      <section className="blog-wrap" style={{ padding: "34px 20px 70px" }}>
        <h1 className="blog-list-title">Blog</h1>
        <hr className="divider" style={{ marginTop: "28px" }} />
        {posts.length ? (
          <div className="blog-list">
            {posts.map((p) => (
              <BlogListItem key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <div className="blog-empty">
            <p>
              Nothing published yet — notes on full-stack development, testing and lessons from
              real projects will appear here once the first post is published.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
