import { cookies } from 'next/headers'
import { Suspense } from 'react'

async function ThemeGreeting() {
  const cookieStore = await cookies()
  const theme = cookieStore.get('theme')?.value || 'light'
  return <p>Tema scelto: {theme}</p>
}

export default function Page() {
  return (
    <>
      <h1>Pannello</h1>
      <Suspense fallback={<p>Caricamento...</p>}>
        <ThemeGreeting />
      </Suspense>
    </>
  )
}
