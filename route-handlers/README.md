# Route handler

Progetto di esempio del capitolo 10 del libro *Next.js 16*. Mostra le API scritte con i route handler: GET, POST, parametri, cookie, redirect, CORS e una risposta statica.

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

- `app/api/route.ts`: risposta GET semplice.
- `app/api/posts/route.ts`: elenco con filtro `category`.
- `app/api/posts/[slug]/route.ts`: un articolo, o 404 se non esiste.
- `app/api/login/route.ts`: POST di accesso, 401 con credenziali sbagliate. Utente `maria`, password di prova `password-di-prova`.
- `app/api/cookie/route.ts`: imposta un cookie.
- `app/api/redirect/route.ts`: redirect 307.
- `app/api/cors/route.ts`: intestazione `Access-Control-Allow-Origin`.
- `app/api/statico/route.ts`: risposta statica con `force-static`.
- `lib/data.ts`: dati di prova.

