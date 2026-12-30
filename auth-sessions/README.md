# Autenticazione e sessioni

Progetto di esempio del capitolo 12 del libro *Next.js 16*. Mostra il login con una sessione firmata in un cookie, la protezione di una pagina con `proxy.ts` e il logout.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.

## Come eseguirlo

```bash
# > Terminale
npm install
SESSION_SECRET=chiave-di-prova-locale npm run dev
```

Per compilare e controllare il codice:

```bash
# > Terminale
npm run build
npm run lint
```

`SESSION_SECRET` è obbligatorio: senza di lui il progetto non parte. Il valore `chiave-di-prova-locale` serve solo per la prova in locale.

Utente di prova: `maria`, password `password-di-prova`. Sono valori locali, da non usare altrove.

## Cosa contiene

- `lib/session.ts`: crea e legge la sessione firmata con HMAC-SHA256.
- `lib/users.ts`: l'unico utente di prova, con la password salvata come hash `scrypt`.
- `lib/dal.ts`: `authenticatedUser()`, che reindirizza a `/login` se la sessione manca.
- `proxy.ts`: controlla il cookie per le rotte di `/private-area`.
- `app/login/`: il modulo di accesso, le azioni `logIn` e `logOut`.
- `app/private-area/page.tsx`: la pagina protetta.

## Verifica

Con il server avviato, senza cookie `/private-area` reindirizza a `/login`. Con l'accesso corretto la pagina dice `Benvenuta, maria.`. Con una password errata il modulo mostra `Utente o password non validi.`
