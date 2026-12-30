# Fundamentals

Progetto di esempio del capitolo 03 del libro *Next.js 16*. Mostra tre cose: un layout che importa un CSS globale, un `template.tsx` e una pagina con metadati.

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

- `app/layout.tsx`: il layout principale. Importa `globals.css` e definisce `html` e `body`.
- `app/globals.css`: il CSS globale, con `font-family: sans-serif` sul `body`.
- `app/template.tsx`: un template che avvolge ogni pagina in un `div`. A differenza del layout, il template non mantiene lo stato tra una navigazione e l'altra.
- `app/page.tsx`: la pagina principale, con l'oggetto `metadata`. Il titolo della pagina diventa `Next.js`.

## Verifica

Con il server avviato, il titolo nell'HTML è `<title>Next.js</title>`. Il paragrafo della pagina è dentro il `div` del template, e l'HTML dichiara il file CSS globale.

Il progetto non contiene gli esempi di `route.ts`, `loading.js`, `error.js`, `not-found.js` e `global-error.js` citati nel capitolo, né le rotte con parametri del capitolo 04.
