// Genera un HTML completo por ruta a partir de dist/index.html y del build SSR.
import fs from 'node:fs'
import path from 'node:path'
import { render, SEO, NO_ENCONTRADA, SITIO, canonica, datosEstructurados } from '../build/ssr/entry-server.js'

const dist = path.resolve('dist')
const escapar = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// El CSS va dentro del HTML: evita una petición que bloquea la primera pintura
const plantilla = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => `<style>${fs.readFileSync(path.join(dist, href), 'utf8').trim()}</style>`)

for (const marca of ['<!--seo-->', '<!--fuentes-->', '<!--app-->', '<style>']) {
  if (!plantilla.includes(marca)) throw new Error(`Falta ${marca} en dist/index.html`)
}

const ARCHIVO = ['archivo/archivo-titulos', 'archivo/archivo-400', 'archivo/archivo-600']
const ANTERIORES = ['bebas-neue-v16-latin/bebas-neue-v16-latin-regular', 'barlow-v13-latin/barlow-v13-latin-regular', 'barlow-v13-latin/barlow-v13-latin-600', 'archivo/archivo-600']
const fuentes = (ruta) => (ruta === '/' ? ARCHIVO : ANTERIORES)
  .map((f) => `<link rel="preload" href="/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ')

function cabeza({ title, description }, ruta) {
  const t = escapar(title)
  const d = escapar(description)
  if (!ruta) return `<title>${t}</title>\n    <meta name="description" content="${d}" />\n    <meta name="robots" content="noindex" />`
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${canonica(ruta)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Adiestramiento Montesuma" />',
    '<meta property="og:locale" content="es_CR" />',
    `<meta property="og:url" content="${canonica(ruta)}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${SITIO}/og-image.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Logo de Adiestramiento Montesuma, Costa Rica" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${JSON.stringify(datosEstructurados(ruta)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

const escribir = (archivo, seo, ruta) => {
  const html = plantilla
    .replace('<!--seo-->', () => cabeza(seo, ruta))
    .replace('<!--fuentes-->', () => fuentes(ruta))
    .replace('<!--app-->', () => render(ruta ?? '/404'))
  fs.writeFileSync(path.join(dist, archivo), html)
  console.log(`${archivo.padEnd(18)} ${(html.length / 1024).toFixed(0)} KB`)
}

for (const [ruta, seo] of Object.entries(SEO)) escribir(ruta === '/' ? 'index.html' : `${ruta.slice(1)}.html`, seo, ruta)
escribir('404.html', NO_ENCONTRADA)

const hoy = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(SEO)
    .map((r) => `  <url><loc>${canonica(r)}</loc><lastmod>${hoy}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
)
