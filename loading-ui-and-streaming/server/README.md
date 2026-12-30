# Loading e streaming (server di supporto)

Piccolo server Node.js senza dipendenze, usato dal progetto `loading-ui-and-streaming/client`. Risponde dopo venti secondi.

## Requisiti

- Node.js 20.9 o successivo.

## Come eseguirlo

```bash
# > Terminale
node app.js
```

Il server ascolta sulla porta `3001`.

## Cosa contiene

- `app.js`: il server. Non ha `package.json` né dipendenze, e non è incluso nel lint.
