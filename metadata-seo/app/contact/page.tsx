import type { Metadata } from 'next'

type Props = {
  searchParams: Promise<{ subject?: string }>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { subject } = await searchParams
  const title = subject ? `Contatti: ${subject}` : 'Contatti'
  return {
    title,
    description: 'Scrivici per domande e segnalazioni.',
    robots: { index: false },
  }
}

export default function Contact() {
  return <p>Contatti</p>
}
