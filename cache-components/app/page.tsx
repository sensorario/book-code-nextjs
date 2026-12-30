import { Suspense } from 'react'
import { getNews } from '../lib/data'

async function UltimeNotizie() {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  const news = await getNews()
  return (
    <ul>
      {news.map((item) => (
        <li key={item.id}>{item.title}</li>
      ))}
    </ul>
  )
}

export default function Page() {
  return (
    <>
      <h1>Il mio blog</h1>
      <Suspense fallback={<p>Caricamento dei post...</p>}>
        <UltimeNotizie />
      </Suspense>
    </>
  )
}
