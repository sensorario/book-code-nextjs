'use client'

import dynamic from 'next/dynamic'

const Chart = dynamic(() => import('./Chart'), {
  ssr: false,
  loading: () => <p>Carico il grafico...</p>,
})

export default function LazyChart() {
  return <Chart />
}
