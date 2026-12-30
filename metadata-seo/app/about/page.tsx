import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chi siamo',
  description: 'Chi siamo, in una frase.',
  openGraph: {
    title: 'Chi siamo',
    url: '/about',
  },
}

export default function About() {
  return <p>Chi siamo</p>
}
