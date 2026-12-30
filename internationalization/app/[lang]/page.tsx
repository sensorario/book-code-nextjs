import { notFound } from 'next/navigation'
import { texts, isLanguage } from '../../lib/dictionaries'

export const dynamicParams = false

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLanguage(lang)) {
    notFound()
  }
  const t = texts[lang]
  return (
    <main>
      <h1>{t.title}</h1>
      <p>{t.greeting}</p>
    </main>
  )
}
