# Cache Components

Progetto di esempio del capitolo 09 del libro *Next.js 16*. Mostra il modello Cache Components: una funzione salvata in cache con `"use cache"` e `cacheLife`, e una lista di notizie dentro `<Suspense>`.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.

## Come eseguirlo

```bash
# > Terminale
npm install
npm run dev
```

Poi apri `http://localhost:3000`.

Per compilare e controllare il codice:

```bash
# > Terminale
npm run build
npm run lint
```

## Cosa contiene

- `next.config.ts`: attiva `cacheComponents: true`.
- `lib/data.ts`: la funzione `getNews`, con `'use cache'` e `cacheLife('hours')`. Restituisce due notizie di prova, senza database.
- `app/page.tsx`: il titolo della pagina e un componente `UltimeNotizie` dentro `<Suspense>`. Il componente aspetta 1,5 secondi per simulare dati che cambiano, e poi legge le notizie dalla cache.
- `app/layout.tsx`: il layout principale, con `html` e `body`.

## Verifica

Con il server avviato, l'HTML contiene il testo di caricamento `Caricamento dei post...` e le due notizie. Il build passa con Next.js 16.5.3.

Il progetto usa dati di prova al posto di un'API esterna, perché il libro chiede un progetto che si possa eseguire senza rete.
