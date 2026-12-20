import './Hero.css'

// Foto de borde a borde con el texto a la izquierda. El alto sigue la proporción de la foto
// (`proporcion` = alto / ancho), para no recortarla ni estirarla de más. `children` son los botones.
export default function Hero({ titulo, rotulo, texto, media, cierre, proporcion, className = '', children }) {
  return (
    <section className={`hero ${className}`} style={proporcion ? { '--prop': proporcion } : undefined}>
      <div className="hero-foto">{media}</div>
      <div className="hero-texto">
        <h1>{titulo}</h1>
        {rotulo && <p className="etiqueta hero-rotulo">{rotulo}</p>}
        {(texto || children) && (
          <div className="hero-pie">
            {texto && <p>{texto}</p>}
            {children && <div className="acciones">{children}</div>}
          </div>
        )}
      </div>
      {cierre}
    </section>
  )
}
