# Next.js Portfolio — Martin Ndegwa

A portfolio site built with Next.js (Pages Router), showcasing skills, real projects, and contact info.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve the production build
```

## What's here

- **Routing** — file-based routing via the Pages Router: `pages/index.js`, `pages/about.js`, `pages/projects.js`, `pages/contact.js`. `components/Navbar.js` uses `next/link` and highlights the active route via `useRouter().pathname`.
- **Styling** — CSS Modules throughout (`styles/*.module.css`, `components/*.module.css`), plus a small `globals.css` for resets/variables/the `.container` utility.
- **Images** — `next/image` for the profile picture on the home page and each project thumbnail on the Projects page. Remote images are served from `placehold.co`, allow-listed in `next.config.mjs` via `images.remotePatterns`.
- **Server-side rendering** — `pages/projects.js` exports `getServerSideProps`, which runs on the server on every request (not at build time). The page displays the exact server timestamp from that request; reload the page and the timestamp changes, which is the concrete proof it's SSR rather than static generation.
- **Projects page** — links out to the real, live GitHub repos for six projects actually built and pushed during this project's checkpoint series (movie app with routing, Redux to-do, localStorage to-do, FIFA player cards, a Slack bot, and a JS→TS conversion).
- **Contact page** — client-side validated form (name/email/message required, email format checked). No backend is wired up — submitting just confirms locally that validation passed. To make it actually send messages, add a `pages/api/contact.js` API route (e.g. using Resend, Nodemailer, or a form service like Formspree) and POST to it from the form's `handleSubmit`.

## Deployment

This wasn't deployed as part of building it — that requires an account on a hosting platform (Vercel, Netlify, etc.), which is a decision/credential only you can provide. The project is deploy-ready as-is:

1. Push this repo to GitHub (already done).
2. On [vercel.com](https://vercel.com), "Import Project" → select this repo → deploy. Vercel auto-detects Next.js and needs no configuration.
3. Alternatively: `npm run build && npm start` works on any Node host, or use `next export`-style static hosting if you remove `getServerSideProps` (the Projects page's SSR demo specifically requires a Node server, not static hosting, since it needs to run code per-request).

## Notes

- Built and scaffolded with Next.js 16.2.11. This version's own `AGENTS.md`/`CLAUDE.md` flagged that the framework has changed since older training data — the bundled docs under `node_modules/next/dist/docs/` were checked before writing any code (data fetching, routing, `_app.js`, and image config all confirmed consistent with what's used here).
