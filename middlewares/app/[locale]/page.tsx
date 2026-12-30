export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  console.log(locale);
  return <div className="container">locale: {locale}</div>;
}
