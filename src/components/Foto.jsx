import fotos from '../data/fotos.json'

const archivo = (n, ext, w) => `/img/${n}-${w}.${ext}`
const conjunto = (n, ext) => fotos[n].ws.map((w) => `${archivo(n, ext, w)} ${w}w`).join(', ')

// Foto responsive AVIF/WebP. Con un solo tamaño va el archivo directo: el navegador no elige ni corrige la medida
export default function Foto({ n, alt, sizes = '100vw', pos, posMovil, prioridad = false }) {
  const { w, h, ws } = fotos[n]
  const medio = ws.find((x) => x >= 640) ?? ws.at(-1)
  const unica = ws.length === 1
  const style = {
    '--pos': pos,
    '--pos-movil': posMovil,
    '--color': prioridad ? fotos[n].color : undefined,
    '--lq': prioridad ? `url("${fotos[n].lq}")` : undefined,
  }
  return (
    <picture>
      <source type="image/avif" srcSet={unica ? archivo(n, 'avif', medio) : conjunto(n, 'avif')} sizes={unica ? undefined : sizes} />
      <img
        src={archivo(n, 'webp', medio)}
        srcSet={unica ? undefined : conjunto(n, 'webp')}
        sizes={unica ? undefined : sizes}
        width={w}
        height={h}
        alt={alt}
        style={style}
        loading={prioridad ? undefined : 'lazy'}
        fetchPriority={prioridad ? 'high' : undefined}
        decoding="sync" // que ninguna foto aparezca en blanco al entrar
        className={prioridad ? 'foto-lq' : undefined}
      />
    </picture>
  )
}
