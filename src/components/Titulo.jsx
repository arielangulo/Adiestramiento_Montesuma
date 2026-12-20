import { useEntrada } from './entrada'

// Título que llena el ancho disponible. Cada línea puede partirse en trozos que en móvil
// bajan de renglón. `e` y `em` = ancho de la línea más larga en unidades de letra
// (escritorio y móvil); si vienen en lista, cada línea se ajusta sola.
// Entra por línea; con `letras`, letra por letra (para los nombres gigantes).
const de = (v, i) => (Array.isArray(v) ? v[i] : v)

const Letras = ({ texto }) => [...texto].map((l, i) => <span className="letra" key={i} style={{ '--l': i }}>{l}</span>)

export default function Titulo({ as: Tag = 'h2', lineas, e, em, wm, parte, parteMovil, carga, letras, className = '' }) {
  const ref = useEntrada(!carga)
  return (
    <Tag ref={ref} className={`t ${carga ? 't-carga' : ''} ${letras ? 't-letras' : ''} ${className}`} aria-label={letras ? lineas.join(' ') : undefined} style={{ '--parte': parte, '--parte-movil': parteMovil }}>
      {lineas.map((linea, i) => (
        <span className="t-linea" key={i} style={{ '--e': de(e, i), '--em': de(em, i), '--wm': wm && `${de(wm, i)}%`, '--i': i }}>
          {[].concat(linea).map((trozo, j) => <span className="t-trozo" key={trozo} style={{ '--j': j }}><span>{letras ? <Letras texto={trozo} /> : trozo}</span>{' '}</span>)}
        </span>
      ))}
    </Tag>
  )
}
