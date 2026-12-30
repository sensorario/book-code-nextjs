import { Roboto } from 'next/font/google'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto',
})

export default function Page() {
  return (
    <div className={roboto.variable}>
      <h2>Default</h2>
      <h3 className={roboto.className}>Roboto</h3>
      <p style={{ fontFamily: 'var(--font-roboto)' }}>Roboto tramite variabile CSS</p>
    </div>
  )
}
