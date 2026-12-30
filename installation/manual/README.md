# Installazione manuale

Progetto creato a mano, come nel capitolo 02 del libro *Next.js 16*. Una sola pagina con il testo `Hello Next.js 16!`.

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

- `package.json`: le dipendenze e gli script `dev`, `build`, `start` e `lint`.
- `eslint.config.mjs`: la configurazione piatta di ESLint.
- `app/page.tsx`: la pagina di prova.
