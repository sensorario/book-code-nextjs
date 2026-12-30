# Deploy e self-hosting

Progetto di esempio del capitolo 17 del libro *Next.js 16*. Mostra la modalità `standalone`, la copia manuale di `public` e `.next/static`, e una variabile letta a ogni richiesta.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.

## Requisiti

- Node.js 20.9 o successivo.
- npm.

## Come eseguirlo

```bash
# > Terminale
npm install
npm run build
cp -R public .next/standalone/public
cp -R .next/static .next/standalone/.next/static
PORT=3107 HOSTNAME=127.0.0.1 VERSION=1.4.2 node .next/standalone/server.js
```

Poi apri `http://127.0.0.1:3107`. La pagina mostra `Versione: 1.4.2`.

Per compilare e controllare il codice:

```bash
# > Terminale
npm run build
npm run lint
```

## Cosa contiene

- `next.config.ts`: `output: 'standalone'` e `outputFileTracingRoot`, che fissa la radice del progetto, altrimenti `server.js` finisce in una sottocartella se una cartella superiore ha un `package-lock.json`.
- `app/page.tsx`: legge `VERSION` a ogni richiesta, con `export const dynamic = 'force-dynamic'`.
- `public/sample.txt`: un file statico di prova.

## Verifica

Senza la copia di `.next/static`, un file JavaScript risponde 404. Senza `force-dynamic`, la pagina mostra il valore fissato alla build, cioè `non impostata`.
