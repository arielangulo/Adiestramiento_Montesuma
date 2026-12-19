// Título que llena el ancho disponible. Cada línea puede partirse en trozos que en móvil
// bajan de renglón. `e` y `em` = ancho de la línea más larga en unidades de letra
// (escritorio y móvil); si vienen en lista, cada línea se ajusta sola.
const de = (v, i) => (Array.isArray(v) ? v[i] : v)

export default function Titulo({ as: Tag = 'h2', lineas, e, em, wm, parte, parteMovil, carga, className = '' }) {
  return (
    <Tag className={`t ${carga ? 't-carga' : ''} ${className}`} style={{ '--parte': parte, '--parte-movil': parteMovil }}>
      {lineas.map((linea, i) => (
        <span className="t-linea" key={i} style={{ '--e': de(e, i), '--em': de(em, i), '--wm': wm && `${de(wm, i)}%`, '--i': i }}>
          {[].concat(linea).map((trozo) => <span className="t-trozo" key={trozo}><span>{trozo}</span>{' '}</span>)}
        </span>
      ))}
    </Tag>
  )
}
