# Font

Progetto di esempio del capitolo 10 del libro *Next.js 16*. Mostra come usare un font di Google con `next/font/google`: un titolo `h2` con il font predefinito e un titolo `h3` con Roboto.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.
- Una connessione a internet. Durante il build, `next/font/google` scarica il font da Google Fonts.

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

- `app/layout.tsx`: il layout principale, con `html` e `body`.
- `app/page.tsx`: importa Roboto da `next/font/google`, con i pesi 400 e 700 e il sottoinsieme `latin`. Applica il font al titolo `h3` con `roboto.className`.

## Verifica

Con il server avviato, il titolo `h3` nell'HTML ha una classe generata, e il CSS della pagina definisce `font-family: Roboto, Roboto Fallback` per quella classe.

Non ho guardato la pagina nel browser: la resa visiva di Roboto accanto al font predefinito è verificata solo nel codice e nel CSS. Non ho misurato nemmeno l'assenza di sfarfallio di cui parla il capitolo.
