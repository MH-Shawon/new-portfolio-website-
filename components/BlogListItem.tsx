import Link from "next/link";
import type { BlogPost } from "@/types/blog";

// One blog list item, shared by the home Blog section and the /blog
// listing page — same to same with parthoroy.com's items: 16px medium
// title, 14px grey excerpt, 12px grey "date · read time", whole item
// is the link.
export default function BlogListItem({ post }: { post: BlogPost }) {
  const meta = [post.date, post.readTime].filter(Boolean).join(" · ");
  return (
    <Link className="blog-item" href={`/blog/${post.slug}`}>
      <h3>{post.title}</h3>
      {post.excerpt && <p>{post.excerpt}</p>}
      {meta && <div className="blog-meta">{meta}</div>}
    </Link>
  );
}
