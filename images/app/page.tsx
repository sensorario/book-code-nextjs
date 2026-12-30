import Image from 'next/image'
import landscape from '../public/landscape.png'

export default function Home() {
  return (
    <main style={{ maxWidth: 800 }}>
      <h1>Immagini ottimizzate</h1>
      <Image
        src={landscape}
        alt="Un paesaggio di prova"
        preload
        placeholder="blur"
        sizes="(max-width: 800px) 100vw, 800px"
        style={{ width: '100%', height: 'auto' }}
      />
      <Image
        src="/landscape.png"
        alt="Stesso paesaggio, dimensioni fisse"
        width={320}
        height={180}
      />
    </main>
  )
}
