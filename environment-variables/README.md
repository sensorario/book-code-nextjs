# Variabili d'ambiente

Progetto di esempio del capitolo 14 del libro *Next.js 16*. Mostra le variabili di `.env` e `.env.local`, la differenza con `NEXT_PUBLIC_`, e il pacchetto `server-only`.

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

- `.env`: `SITE_NAME` e `NEXT_PUBLIC_PUBLIC_NAME`.
- `.env.local`: `SECRET_KEY`, un valore di prova.
- `lib/secrets.ts`: importa `server-only` e legge `SECRET_KEY`.
- `components/PublicPart.tsx`: un componente client che mostra la variabile pubblica.
- `app/page.tsx`: pagina dinamica che legge `SITE_NAME` alla richiesta.

## Verifica

Con `SITE_NAME` impostata all'avvio, la pagina mostra quel valore. La variabile `NEXT_PUBLIC_` resta quella della build. Il valore di `SECRET_KEY` non compare nell'HTML.
