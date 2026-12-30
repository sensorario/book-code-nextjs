# Styling

Progetto di esempio del capitolo 07 del libro *Next.js 16*. Mostra tre modi di dare stile a una pagina nello stesso progetto: un CSS module, un foglio Sass globale e Tailwind 4.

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

- `app/root.module.css`: un CSS module con la classe `.redtitle`, rossa. Next.js rinomina la classe in modo che sia valida solo nel file che la importa.
- `app/layout.tsx`: il layout principale. Usa `styles.redtitle` per il titolo "Next.js tutorial" e importa `globals.css`.
- `app/globals.css`: contiene solo `@import "tailwindcss";`, cioè Tailwind 4.
- `styles/globals.scss`: un foglio Sass con la variabile `$primary-color` e la classe `.primary`, verde.
- `app/page.tsx`: importa `globals.scss` e applica la classe `primary` al titolo della pagina.
- `next.config.js`: configura `sassOptions.includePaths` per trovare i file in `styles`.
- `postcss.config.mjs`: collega Tailwind a PostCSS con `@tailwindcss/postcss`.

## Verifica

Con il server avviato, la pagina usa `<h1 class="primary">` per il titolo verde, e il primo `h1` del layout ha una classe generata che nel CSS è `color: red`. Il CSS servito contiene `.primary{color:#64ff00}`.

Ho anche provato su una copia la variante con il blocco `:export`, che il capitolo descrive. Con Turbopack, il valore Sass non arriva al componente client, e con `next build --webpack` sì. Questa verifica è nella copia, non nel progetto.

Non ho guardato la pagina nel browser: il colore verde e quello rosso sono verificati nel CSS servito, non sullo schermo.

Il progetto non contiene l'esempio Bootstrap citato nel capitolo.
