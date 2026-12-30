# Database e dati

Progetto di esempio del capitolo 13 del libro *Next.js 16*. Un'app di appunti personali: ogni utente vede e modifica solo i propri, salvati in SQLite con `better-sqlite3`.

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

Il file del database, `data.db`, viene creato nella cartella del progetto alla prima esecuzione. È nel `.gitignore`, quindi non finisce nel repository.

## Cosa contiene

- `lib/db.ts`: apre il database e crea la tabella `notes`.
- `lib/notes.ts`: `listNotes`, `addNote` e `deleteNote`. Ogni query filtra con `owner = ?`, così un utente non vede né cancella gli appunti di un altro.
- `app/notes/page.tsx`: la pagina degli appunti, un componente server.
- `app/notes/actions.ts`: le azioni `add` e `remove`, che chiamano `revalidatePath('/notes')`.
- `lib/session.ts`, `lib/users.ts`, `lib/dal.ts` e `proxy.ts`: l'autenticazione del capitolo 12.

## Verifica

Il progetto ha un solo utente, `maria`, come il capitolo 12. Per verificare la separazione tra utenti, il capitolo usa un appunto di un altro proprietario inserito direttamente nel database: vedi la sezione `Cosa provare` del capitolo.
