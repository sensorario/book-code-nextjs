# Styling con Bootstrap

Progetto di esempio del capitolo 07 del libro *Next.js 16*. Mostra Bootstrap importato nel layout, con una classe del suo CSS sul pulsante.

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

- `app/layout.tsx`: il layout principale. Importa `bootstrap/dist/css/bootstrap.css` e applica la classe `container` al `body`.
- `app/page.tsx`: una pagina con un pulsante `btn btn-primary`.

