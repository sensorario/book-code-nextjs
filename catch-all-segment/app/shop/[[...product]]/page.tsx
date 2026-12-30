export default async function PageSlug({
  params,
}: {
  params: Promise<{ product?: string[] }>
}) {
  const { product } = await params
  console.log(product)
  return <h2>Segment catch all</h2>
}
