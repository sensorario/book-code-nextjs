# Test

Progetto di esempio del capitolo 18 del libro *Next.js 16*. Una funzione per il calcolo del prezzo con IVA, con tre test scritti con Vitest.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.

## Come eseguirlo

```bash
# > Terminale
npm install
npm test
```

Per compilare e controllare il codice:

```bash
# > Terminale
npm run build
npm run lint
```

## Cosa contiene

- `lib/price.ts`: la funzione `priceWithVat`.
- `lib/price.test.ts`: tre test.

Il comando `npm test` esegue `vitest run`.

## Verifica

Con l'errore introdotto nel capitolo, `vatRate / 10` al posto di `vatRate / 100`, due test falliscono con `expected 320 to be 122` e `expected 32 to be 12.2`.
