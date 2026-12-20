import Titulo from './Titulo'
import './Hero.css'

// Portada a pantalla completa. `titulo` son las props de Titulo. En los servicios,
// `servicio` marca la foto que recibe la transición entre páginas.
export default function Hero({ titulo, media, texto, servicio }) {
  return (
    <section className={servicio ? 'portada' : 'portada portada-inicio'}>
      <div className={servicio ? 'portada-foto hero-media' : 'portada-foto'}>{media}</div>
      <Titulo as="h1" carga {...titulo} />
      {texto && <p className="portada-desc">{texto}</p>}
    </section>
  )
}
