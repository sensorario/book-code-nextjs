export const dynamic = 'force-dynamic'

export default function Home() {
  return (
    <main>
      <h1>Deploy di prova</h1>
      <p>Versione: {process.env.VERSION ?? 'non impostata'}</p>
    </main>
  )
}
