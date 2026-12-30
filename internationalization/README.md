# Internazionalizzazione

Progetto di esempio del capitolo 19 del libro *Next.js 16*. Le pagine in italiano e inglese sotto `/it` e `/en`, un dizionario tipizzato e un redirect dalla radice.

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

- `app/layout.tsx`: il layout radice, che restituisce solo i figli.
- `app/[lang]/layout.tsx`: il tag `html` con l'attributo `lang`.
- `app/[lang]/page.tsx`: la pagina, con `dynamicParams = false`.
- `lib/dictionaries.ts`: le lingue supportate e i testi.
- `proxy.ts`: redirect da `/` a `/it`.

## Verifica

Con il server avviato, `/` risponde 307 verso `/it`, `/it` e `/en` rispondono 200, e `/fr` risponde 404.
