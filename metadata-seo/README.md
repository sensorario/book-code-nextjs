# Metadati e SEO

Progetto di esempio del capitolo 16 del libro *Next.js 16*. Metadati nel layout e nelle pagine, il template del titolo, una sitemap e un `robots.txt`.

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

- `app/layout.tsx`: `metadataBase`, il titolo predefinito e il template.
- `app/about/page.tsx` e `app/contact/page.tsx`: i metadati della pagina. Su `/contact` il titolo cambia con il parametro `subject`, e la pagina non viene indicizzata.
- `app/sitemap.ts` e `app/robots.ts`: la sitemap e il `robots.txt`.

Gli indirizzi usano il dominio di prova `esempio.test`.

## Verifica

Con il server avviato: `/about` ha il titolo `Chi siamo | Laboratorio di prova`, `/contact?subject=prova` ha `Contatti: prova | Laboratorio di prova`, `/sitemap.xml` e `/robots.txt` rispondono con il contenuto descritto nel capitolo.
