import PublicPart from '../components/PublicPart'
import { secretKey } from '../lib/secrets'

export const dynamic = 'force-dynamic'

export default function Home() {
  return (
    <main>
      <h1>Variabili d&apos;ambiente</h1>
      <section>
        <h2>Componente server</h2>
        <p>SITE_NAME: {process.env.SITE_NAME ?? 'assente'}</p>
        <p>Chiave segreta presente: {secretKey() ? 'sì' : 'no'}</p>
      </section>
      <PublicPart />
    </main>
  )
}
