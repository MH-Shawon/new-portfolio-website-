import BlogEditor from "./BlogEditor";

// Server component: route params arrive as a promise in Next 16 and
// can be awaited here — no useParams client hook needed, so nothing
// blocks prerendering.
export default async function MeBlogEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BlogEditor id={id} />;
}
