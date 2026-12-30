# Rotte parallele e stato

Progetto di esempio del capitolo 04 del libro *Next.js 16*. Mostra slot paralleli con stato di navigazione: la sezione attiva si legge con `useSelectedLayoutSegment`.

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

- `app/layout.tsx`: il layout con gli slot `children`, `auth` e `analytics`.
- `app/NavAuth.tsx`: un componente client che legge il segmento attivo dello slot `auth`.
- `app/@auth/`: lo slot di accesso, con `default.tsx` e la pagina `login`.
- `app/@analytics/`: lo slot di analisi, con `default.tsx`, un layout con i link e le pagine `trends` e `visitors`.
- `app/trends/` e `app/visitors/`: pagine con lo stesso percorso degli slot, necessarie perché Next.js le costruisca.

