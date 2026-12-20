import { useEntrada } from './entrada'

// Título largo que entra palabra por palabra y respeta los saltos de línea del texto.
export default function Frase({ as: Tag = 'h2', children }) {
  const ref = useEntrada()
  return (
    <Tag ref={ref} className="titulo">
      {children.split(/(\s+)/).map((p, i) => (i % 2 ? p : <span className="palabra" key={i} style={{ '--l': i / 2 }}><span>{p}</span></span>))}
    </Tag>
  )
}
