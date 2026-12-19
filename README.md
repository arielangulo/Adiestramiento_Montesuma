# Adiestramiento Montesuma

Official website for **Adiestramiento Montesuma**, a Costa Rican company specializing in high-performance dog training with over 30 years of experience in tracking, protection, and obedience under international IGP standards.

🌐 **Official Website:** https://adiestramientomontesuma.com

---

## Overview

Corporate website built to strengthen the company's digital presence and bring in enquiries by WhatsApp and phone, while reflecting the discipline of its training programs.

Every route is prerendered to static HTML at build time and hydrated by React in the browser, so each service page has its own title, description and canonical URL.

---

## Tech Stack

- React 19
- Vite 8
- React Router 7
- React Icons
- CSS3 (custom styling)
- Vercel

---

## Commands

```bash
npm install
npm run dev      # development server
npm run build    # client build + prerender of every route into dist/
npm run lint
```

`npm run build` runs three steps: the client bundle, a server bundle in `build/ssr`, and `scripts/prerender.mjs`, which writes one HTML file per route plus `404.html` and `sitemap.xml`.

---

## Key Features

- Real routes for each service: `/rastreo`, `/proteccion`, `/obediencia` (old `/#/…` links are redirected)
- "El rastro": a green line that draws itself as the page scrolls and ends at the WhatsApp button, built with CSS scroll-driven animations
- Fixed WhatsApp and phone bar on mobile
- Responsive AVIF/WebP images and clips under 5 seconds that load after the page, play once and pause off screen
- WhatsApp messages specific to each page
- `prefers-reduced-motion` respected throughout

---

## Project Structure

```text
originales/images/   Source photos and videos (not deployed)
public/img, video    Optimized files served by the site
scripts/prerender.mjs
src/
├── components/      Navbar, Hero, HeroVideo, Foto, Rastro, BarraMovil, Footer, ServicePageLayout
├── data/            Contact details, SEO metadata, image sizes
├── pages/           Home, Rastreo, Proteccion, Obediencia, NoEncontrada
├── sections/        Portada, Servicios, Hoteleria, Equipo, Campo, Contacto
├── entry-server.jsx
└── main.jsx
```

Page titles and descriptions live in `src/data/seo.js`; phone, location and links in `src/data/contacto.js`.

---

## Design

Black background, full-color photography and very large condensed type.

### Color Palette

| Token | Value |
|--------|-------|
| Background | `#0A0A0A` |
| Primary | `#2D7A4F` |
| Accent | `#3A9E65` |

### Typography

- **Archivo** (variable width, 62–125%) — Home page titles, text, navigation and buttons
- **Bebas Neue** — Display headings on the service pages
- **Barlow Condensed** — Section headings on the service pages
- **Barlow** — Body text on the service pages

---

## Author

**Ariel Angulo Méndez**

Frontend Developer