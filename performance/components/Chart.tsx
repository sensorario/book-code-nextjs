'use client'

import { data } from './data'

export default function Chart() {
  return (
    <section>
      <h2>Grafico</h2>
      <p>Voci: {data.length}</p>
    </section>
  )
}
