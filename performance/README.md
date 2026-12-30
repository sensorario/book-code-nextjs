# Performance

Progetto di esempio del capitolo 20 del libro *Next.js 16*. Un componente pesante caricato solo quando serve, con `next/dynamic`, e la misura dei file prodotti dalla build.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.

## Come eseguirlo

```bash
# > Terminale
npm install
npm run dev
```

Per compilare e controllare il codice:

```bash
# > Terminale
npm run build
npm run lint
```

## Cosa contiene

- `components/data.ts`: un elenco di 3000 voci, che pesa circa 236 KB nel bundle.
- `components/Chart.tsx`: il componente che usa l'elenco.
- `components/LazyChart.tsx`: lo carica con `dynamic`, con `ssr: false`.

Per misurare i file dopo la build: `ls -S .next/static/chunks/*.js | head -5`.

## Verifica

Con `ssr: false`, la prima risposta contiene `Carico il grafico` e non i dati. Il chunk con l'elenco non è tra quelli dichiarati dall'HTML iniziale.
