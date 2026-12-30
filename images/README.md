# Immagini

Progetto di esempio del capitolo 15 del libro *Next.js 16*. Mostra il componente `next/image` con un'immagine importata e una con dimensioni fisse.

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

- `public/landscape.png`: un'immagine di prova di 1600 per 900 pixel, generata per il progetto. Non è l'immagine usata nel libro.
- `app/page.tsx`: due immagini, una con `sizes` e `preload`, una con `width` e `height`.

## Verifica

Le misure del capitolo, come i byte di ogni formato, sono riferite a questa immagine di prova. Con un'altra immagine i numeri cambiano.
