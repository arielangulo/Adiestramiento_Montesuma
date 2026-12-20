import './Rastro.css'

// Un tramo del rastro: baja por un margen (lado L o R). Con `gira`, primero cruza desde el
// otro margen y deja un objeto en el ángulo, como en una pista IGP. `entra` = primer tramo,
// viene de afuera de la pantalla; `fin` = último, termina en el botón de WhatsApp.
export default function Rastro({ lado = 'L', gira = false, entra = false, fin = false }) {
  const cruza = gira || entra || fin
  return (
    <span className={`rastro rastro-${lado}${gira ? ' rastro-gira' : ''}${entra ? ' rastro-gira rastro-entra' : ''}${fin ? ' rastro-fin' : ''}`} aria-hidden="true">
      <i className="rastro-baja"><b /></i>
      {cruza && <i className="rastro-cruza"><b /></i>}
      {gira && <i className="rastro-objeto" />}
    </span>
  )
}
