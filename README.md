# Adiestramiento Montesuma

Website for **Adiestramiento Montesuma**, a dog training company in Cartago, Costa Rica: tracking, protection and obedience under IGP standards, plus dog boarding.

🌐 https://adiestramientomontesuma.com

## Stack

- React 19, React Router 7, Vite 8
- Plain CSS (no UI or animation libraries)
- Self-hosted fonts: Anton, Barlow Condensed, Newsreader, Besley
- Responsive AVIF/WebP images
- Every route is prerendered to static HTML at build time
- Hosted on Vercel

## Run it

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # development server at http://localhost:5173
```

## Build

```bash
npm run build     # output in dist/
npm run preview   # serve the build locally
npm run lint
```

`npm run build` makes the client bundle, a server bundle in `build/ssr`, and runs `scripts/prerender.mjs`, which writes one HTML file per route (`/`, `/rastreo`, `/proteccion`, `/obediencia`), `404.html` and `sitemap.xml`. Old `/#/…` links are redirected in the browser to the new routes.

## Where things are

- `src/sections/`: home page sections
- `src/pages/`: service pages and 404
- `src/data/contacto.js`: phone, WhatsApp, address and links
- `src/data/seo.js`: page titles and descriptions
- `src/data/fotos.json`: available sizes of each photo in `public/img/`

## Author

Designed and developed by [Ariel Angulo Méndez](https://www.arielangulo.com).
