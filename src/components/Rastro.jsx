import './Rastro.css'

// Un tramo del rastro: baja por un margen (lado L o R). Con `gira`, primero
// cruza desde el otro margen y deja un objeto en el ángulo, como en una pista IGP.
export default function Rastro({ lado = 'L', gira = false }) {
  return (
    <span className={`rastro rastro-${lado}${gira ? ' rastro-gira' : ''}`} aria-hidden="true">
      <i className="rastro-baja" />
      {gira && <i className="rastro-cruza" />}
      {gira && <i className="rastro-objeto" />}
    </span>
  )
}
