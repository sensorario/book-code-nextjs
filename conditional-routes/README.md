# Rotte condizionali

Progetto di esempio del capitolo 09 del libro *Next.js 16*. Mostra una scelta fatta nel layout: con il cookie `utente` si vede la dashboard, altrimenti il login.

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

- `lib/auth.ts`: legge il cookie `utente`.
- `lib/dal.ts`: i dati riservati della dashboard.
- `app/layout.tsx`: sceglie lo slot `dashboard` o `login` in base all'utente.
- `app/@login/page.tsx` e `app/@dashboard/page.tsx`: i due slot.

Per provare la dashboard, invia un cookie `utente=maria` con il browser o con `curl`.

