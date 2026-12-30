# Rendering e cache

Progetto di esempio del capitolo 09 del libro *Next.js 16*. Legge un cookie alla richiesta, mostra una pagina in cache e aggiorna la cache con `updateTag` dopo una server action.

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

- `app/panel/page.tsx`: legge il cookie `theme` alla richiesta, dentro un `Suspense`.
- `app/utente/[id]/page.tsx`: il nome dell'utente è in cache, con `cacheTag` e `cacheLife`.
- `app/actions.ts`: la server action `saveName`, che chiama `updateTag`.
- `lib/users.ts`: un elenco in memoria, con un utente di prova `1`, `Maria`.

## Verifica

Con `theme=dark` il pannello è scuro, senza cookie è chiaro. Dopo la modifica del nome, `/utente/1` mostra il nuovo nome subito. Senza `cacheTag` il nome vecchio resta: la prova del capitolo.
