import './Hero.css'

// Foto a pantalla completa con el título encima. `children` son los botones; `rotulo` y `cierre`, solo de la portada.
export default function Hero({ titulo, rotulo, texto, media, cierre, className = '', children }) {
  return (
    <section className={`hero ${className}`}>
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
        {cierre}
      </div>
    </section>
  )
}
