import Link from "next/link";
import { blogPosts } from "@/data/blog";

// Blog is an honest empty state (blog = []); the non-empty rendering
// below exists for future posts only.
export default function BlogSection() {
  return (
    <section className="section wrap" id="blog">
      <div className="sec-head">
        <h2>Blog</h2>
        <Link className="view-all" href="/#blog" scroll={false}>
          View all
          <span className="arr" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
      <div id="blogArea">
        {blogPosts.length ? (
          blogPosts.map((post) => (
            <article className="blog-item" key={post.title}>
              <div>
                <h3>{post.title}</h3>
                <p>{post.excerpt ?? ""}</p>
                <div className="blog-meta">
                  {post.date ?? ""}
                  {post.readTime ? ` · ${post.readTime}` : ""}
                  <span className="arr" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="blog-empty">
            <p>
              Nothing published yet — notes on full-stack development, testing and lessons from
              real projects will appear here once the blog is connected.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
