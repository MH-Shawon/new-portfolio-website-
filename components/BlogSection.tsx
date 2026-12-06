import Link from "next/link";
import { getBlogPosts } from "@/lib/services";

// Blog reads the live backend (published posts only); the static file
// is the fallback, and it is empty on purpose — the home Blog section
// renders the honest empty state until the first post is published.
export default async function BlogSection() {
  const blogPosts = await getBlogPosts();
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
