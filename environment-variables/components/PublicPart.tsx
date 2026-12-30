'use client'

export default function PublicPart() {
  return (
    <section>
      <h2>Componente client</h2>
      <p>NEXT_PUBLIC_PUBLIC_NAME: {process.env.NEXT_PUBLIC_PUBLIC_NAME ?? 'assente'}</p>
    </section>
  )
}
