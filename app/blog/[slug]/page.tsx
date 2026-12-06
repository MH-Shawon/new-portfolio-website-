import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostView from "@/components/BlogPostView";
import { getBlogPostBySlug } from "@/lib/services";

// Reads the live backend (no-store fetch) — renders per request, see
// the same note on the home page (Next 16 Cache Components). No
// generateStaticParams: the blog starts empty, and Cache Components
// requires that function to return at least one result — new posts
// render on demand anyway.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Blog — Md Mohsin Hossain" };
  return {
    title: `${post.title} — Md Mohsin Hossain`,
    description: post.excerpt ?? undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  // Unknown slug → 404 (a draft or unpublished post is not public).
  if (!post) notFound();
  return (
    <main>
      <section className="blog-wrap" style={{ padding: "34px 20px 70px" }}>
        <BlogPostView post={post} />
      </section>
    </main>
  );
}
