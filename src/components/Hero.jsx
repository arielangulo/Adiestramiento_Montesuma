import './Hero.css'

// Foto a pantalla completa con el título encima. `children` son los botones.
export default function Hero({ titulo, texto, media, className = '', children }) {
  return (
    <section className={`hero ${className}`}>
      <div className="hero-foto">{media}</div>
      <div className="hero-texto">
        <h1>{titulo}</h1>
        {(texto || children) && (
          <div className="hero-pie">
            {texto && <p>{texto}</p>}
            {children && <div className="acciones">{children}</div>}
          </div>
        )}
      </div>
    </section>
  )
}
