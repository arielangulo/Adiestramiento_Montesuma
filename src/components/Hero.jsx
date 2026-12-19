import './Hero.css'

// Portada compartida: foto o video arriba, el rastro como borde y la acción sobre negro sólido
export default function Hero({ titulo, media, children }) {
  return (
    <section className="hero">
      <div className="hero-foto">
        <div className="hero-media">{media}</div>
        <h1 className="hero-titulo">
          {titulo.map((linea, i) => (
            <span key={linea}>{i > 0 && ' '}{linea}</span>
          ))}
        </h1>
      </div>
      <div className="hero-base">
        <span className="rastro-hero" aria-hidden="true">
          <i className="rastro-cruza" />
          <i className="rastro-baja" />
        </span>
        {children}
      </div>
    </section>
  )
}
