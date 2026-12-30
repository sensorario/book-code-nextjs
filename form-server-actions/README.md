# Form e server actions

Progetto di esempio del capitolo 11 del libro *Next.js 16*. Un modulo di iscrizione con `useActionState`, validazione sul server e stato di invio.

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

- `app/subscribe/actions.ts`: la server action `subscribe`, con il controllo del nome e dell'email. Aspetta 1,5 secondi per mostrare lo stato di invio.
- `app/subscribe/SubscribeForm.tsx`: il modulo, un componente client con `useActionState` e `useFormStatus`.
- `app/subscribe/page.tsx`: la pagina che lo contiene.

## Verifica

Nel browser, inviando il modulo vuoto compaiono gli errori e i campi si svuotano. Con dati corretti il pulsante mostra `Invio in corso...`, poi compare il messaggio di conferma.
