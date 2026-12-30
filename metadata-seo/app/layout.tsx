import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://esempio.test'),
  title: {
    default: 'Laboratorio di prova',
    template: '%s | Laboratorio di prova',
  },
  description: 'Un sito di prova per il capitolo sui metadata.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  )
}
