export default async function PageSlug({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <h1>Page Slug ({slug})</h1>;
}
