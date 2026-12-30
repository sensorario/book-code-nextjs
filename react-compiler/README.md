# React Compiler

Progetto di esempio del capitolo 02 del libro *Next.js 16*. Mostra come abilitare il React Compiler con `reactCompiler: true` in `next.config.ts` e il plugin `babel-plugin-react-compiler`.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.

## Come eseguirlo

```bash
# > Terminale
npm install
npm run dev
```

Per compilare con Turbopack, il default, o con webpack:

```bash
# > Terminale
npm run build
npx next build --webpack
```

Per controllare il codice: `npm run lint`.

## Cosa contiene

- `next.config.ts`: `reactCompiler: true`.
- `package.json`: il plugin `babel-plugin-react-compiler`, installato con `npm install babel-plugin-react-compiler@latest`.
- `app/`: un layout e una pagina di prova.

## Verifica

Senza il plugin la build fallisce con un errore che chiede di installare `babel-plugin-react-compiler`. Con il plugin la build passa sia con Turbopack sia con `next build --webpack`.
