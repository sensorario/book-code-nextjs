# Codice del libro Next.js 16

Questo repository contiene i progetti di esempio del libro. Ogni cartella è un progetto Next.js indipendente, con il proprio `package.json` e il proprio `package-lock.json`.

Tutti i progetti usano Next.js 16.5.3, React 19.3.1 e TypeScript. Il lint usa ESLint 9 con la configurazione piatta in `eslint.config.mjs`.

## Requisiti

- Node.js 20.9 o successivo. Le prove sono state fatte con Node.js 22.19.
- npm.

## Come eseguire un progetto

Entra nella cartella del progetto e installa le dipendenze:

```bash
# > Terminale
cd dynamic-routes
npm install
```

Poi puoi avviare il progetto in sviluppo, compilarlo o controllare il codice:

```bash
# > Terminale
npm run dev
npm run build
npm run lint
```

Il comando `npm run dev` avvia il server di sviluppo su `http://localhost:3000`. Il comando `npm run build` compila il progetto come farebbe un deploy, e il comando `npm run lint` controlla il codice con ESLint.

## Progetti

| Cartella | Capitolo | Che cosa mostra |
| --- | --- | --- |
| `installation/manual` | Installazione | Un progetto Next.js creato a mano |
| `catch-all-segment` | Segmento catch-all | Una rotta `[[...product]]` |
| `correggere-l-errore` | Gestione degli errori | Un `error.tsx` con il componente `ErrorPage` |
| `dynamic-routes` | Rotte dinamiche | Una rotta `blog/[slug]` |
| `error-boundary` | Error boundary | Un `error.tsx` in una sottocartella |
| `linking-and-navigating` | Link e navigazione | Link con `next/link` e una lista di post |
| `middlewares` | Proxy | Il file `proxy.ts` che redirige la lingua |
| `page-not-found` | Pagina non trovata | Un `not-found.tsx` |
| `parallel-routes` | Rotte parallele | Slot `@primo` e `@secondo` |
| `route-groups` | Gruppi di rotte | Gruppi `(primo)` con layout condiviso |
| `loading-ui-and-streaming/client` | Loading e streaming | Un `loading.tsx` e un componente che aspetta dati |
| `loading-ui-and-streaming/server` | Loading e streaming | Il server di supporto per il progetto precedente |
| `server-actions/client-component` | Server action | Una server action richiamata da un client component |
| `server-actions/server-components` | Server action | Una server action richiamata da un server component |
| `fundamentals` | Fondamenti | Layout con CSS globale, `template.tsx` e metadati |
| `font` | Font | `next/font/google` con Roboto |
| `styling` | Styling | CSS module, Sass e Tailwind 4 nello stesso progetto |
| `cache-components` | Rendering | `"use cache"`, `cacheLife` e `Suspense` |
| `rendering` | Rendering | Cookie letti alla richiesta, `updateTag` in una server action |
| `environment-variables` | Variabili d'ambiente | `.env`, `.env.local`, `NEXT_PUBLIC_` e `server-only` |
| `form-server-actions` | Form e server action | Un modulo con `useActionState` e validazione sul server |
| `auth-sessions` | Autenticazione | Login con sessione firmata e `proxy.ts` |
| `database` | Database | Appunti per utente con SQLite |
| `deploy-self-hosting` | Deploy | Modalità `standalone` e variabili al deploy |
| `images` | Immagini | `next/image` con un'immagine importata |
| `metadata-seo` | Metadati e SEO | Metadati, sitemap e `robots.txt` |
| `internationalization` | Internazionalizzazione | Lingua nell'indirizzo e dizionario tipizzato |
| `test-next` | Test | Una funzione con test in Vitest |
| `performance` | Performance | Caricamento differito di un componente con `next/dynamic` |
| `react-compiler` | React Compiler | `reactCompiler: true` e il plugin Babel |
| `styling-bootstrap` | Styling | Bootstrap importato nel layout |
| `conditional-routes` | Rotte condizionali | Dashboard o login scelti nel layout con un cookie |
| `route-handlers` | Route handler | API con GET, POST, cookie, redirect e CORS |
| `parallel-routes-state` | Rotte parallele | Slot con stato di navigazione e `useSelectedLayoutSegment` |

## Il server del progetto di streaming

Il progetto `loading-ui-and-streaming/client` chiama `http://localhost:3001`, e la build si ferma se quel server non risponde. Il server è una piccola applicazione Node.js senza dipendenze, che risponde dopo venti secondi.

Per eseguire il progetto client, avvia prima il server in un altro terminale:

```bash
# > Terminale
cd loading-ui-and-streaming/server
node app.js
```

Poi, nel terminale del client, avvia il progetto come gli altri:

```bash
# > Terminale
cd loading-ui-and-streaming/client
npm install
npm run build
```

## Note

- Il file `middlewares/proxy.ts` sostituisce il vecchio `middleware.ts`, che in Next.js 16 non si usa più.
- Nelle pagine dinamiche, `params` e `searchParams` sono una `Promise`, quindi vanno letti con `await`.
- La cartella `page-not-found` contiene ancora un file `yarn.lock`, oltre al `package-lock.json` creato da npm. Il progetto si installa con npm.
- Le cartelle `node_modules` e `.next` non sono nel repository. Vengono create da `npm install` e da `npm run build`.
# book-code-nextjs
