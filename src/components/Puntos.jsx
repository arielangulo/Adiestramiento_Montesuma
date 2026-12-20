// Cuatro puntos en una fila con separadores finos
export default function Puntos({ lista }) {
  return (
    <div className="puntos">
      {lista.map(([titulo, texto], i) => (
        <div key={titulo} data-entra style={{ '--i': i }}><h3>{titulo}</h3><p>{texto}</p></div>
      ))}
    </div>
  )
}
