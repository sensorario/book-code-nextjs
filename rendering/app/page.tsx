import Link from 'next/link'

export default function Home() {
  return (
    <main>
      <Link href="/panel">pannello</Link>
      <br />
      <Link href="/utente/1">utente 1</Link>
    </main>
  )
}
