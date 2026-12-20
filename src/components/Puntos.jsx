import { Separador } from './Marca'

// Cuatro puntos en una fila, debajo de los arcos del logo
export default function Puntos({ lista }) {
  return (
    <>
      <Separador />
      <div className="puntos">
      {lista.map(([titulo, texto], i) => (
        <div key={titulo} data-entra style={{ '--i': i }}><h3>{titulo}</h3><p>{texto}</p></div>
      ))}
      </div>
    </>
  )
}
