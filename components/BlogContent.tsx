import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { extractText, slugifyHeading } from "@/lib/blog-md";

// Renders a post's Markdown body (headings, bold lead-ins, paragraphs,
// lists, links, code) with the measured parthoroy.com blog typography
// (styles live in globals.css under .blog-body).
export default function BlogContent({ content }: { content: string }) {
  return (
    <div className="blog-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => {
            const text = extractText(children);
            return <h2 id={slugifyHeading(text)}>{children}</h2>;
          },
          h3: ({ children }) => {
            const text = extractText(children);
            return <h3 id={slugifyHeading(text)}>{children}</h3>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
