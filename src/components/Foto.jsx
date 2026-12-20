import fotos from '../data/fotos.json'

const conjunto = (n, ext) => fotos[n].ws.map((w) => `/img/${n}-${w}.${ext} ${w}w`).join(', ')

// Foto responsive AVIF/WebP. `movil` = recorte alterno para pantallas angostas.
export default function Foto({ n, alt, sizes = '100vw', pos, posMovil, prioridad = false, movil }) {
  const { w, h, ws } = fotos[n]
  const medio = ws.find((x) => x >= 640) ?? ws.at(-1)
  const style = {
    '--pos': pos,
    '--pos-movil': posMovil ?? pos,
    '--color': prioridad ? fotos[n].color : undefined,
    '--lq': prioridad ? `url("${fotos[n].lq}")` : undefined,
    '--lq-movil': prioridad && movil ? `url("${fotos[movil].lq}")` : undefined,
  }
  return (
    <picture>
      {movil && <source media="(max-width: 600px)" type="image/avif" srcSet={conjunto(movil, 'avif')} sizes="100vw" />}
      {movil && <source media="(max-width: 600px)" type="image/webp" srcSet={conjunto(movil, 'webp')} sizes="100vw" />}
      <source type="image/avif" srcSet={conjunto(n, 'avif')} sizes={sizes} />
      <img
        src={`/img/${n}-${medio}.webp`}
        srcSet={conjunto(n, 'webp')}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt}
        style={style}
        loading={prioridad ? undefined : 'lazy'}
        fetchPriority={prioridad ? 'high' : undefined}
        decoding="sync" // que ninguna foto entre a la pantalla antes de estar lista
        className={prioridad ? 'foto-lq' : undefined}
      />
    </picture>
  )
}
