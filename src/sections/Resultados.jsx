import { useEffect, useRef } from 'react'
import Foto from '../components/Foto'
import Titulo from '../components/Titulo'
import './Resultados.css'

const fotos = [
  { n: 'dog-jump', alt: 'Perro salta una valla de madera con un aporte en la boca', pos: '50% 35%' },
  { n: 'proteccion-ataque', alt: 'Pastor alemán muerde la manga del ayudante' },
  { n: 'security-dog', alt: 'Pastor alemán avanza hacia el ayudante con manga de protección' },
  { n: 'malinois-salto', alt: 'Malinois salta sobre una lona de Adiestramiento Montesuma' },
  { n: 'cachorro-aporte', alt: 'Cachorro de pastor alemán mordisquea un aporte de madera' },
  { n: 'obediencia-negro-heel', alt: 'Perro negro marcha junto al adiestrador en ejercicio de talón' },
  { n: 'dog-mad', alt: 'Pastor alemán ladra al ayudante frente al escondite' },
]

// La galería se mueve de lado con el scroll. Sin soporte o con movimiento reducido
// es una fila que se desliza a mano.
export default function Resultados() {
  const seccion = useRef(null)
  // La fila avanza de lado: sus fotos se piden juntas al acercarse, para que ninguna entre vacía
  useEffect(() => {
    const ojo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      ojo.disconnect()
      e.target.querySelectorAll('img').forEach((img) => { img.loading = 'eager' })
    }, { rootMargin: '100% 0px' })
    ojo.observe(seccion.current)
    return () => ojo.disconnect()
  }, [])

  return (
    <section className="resultados" ref={seccion}>
      <div className="resultados-escena">
        <Titulo lineas={[['NUESTROS', 'RESULTADOS'], ['HABLAN POR', 'SÍ SOLOS']]} e={16.05} em={5.4} wm={75} parte={0.8} parteMovil={0.8} />
        <div className="resultados-marco" tabIndex={0} role="region" aria-label="Fotos de entrenamiento">
          <div className="resultados-fila">
            {fotos.map((f) => (
              <div className={`foto foto-${f.n}`} key={f.n}><Foto {...f} sizes="(max-width: 960px) 85vw, 46vw" /></div>
            ))}
          </div>
        </div>
        <i className="resultados-rastro" aria-hidden="true" />
      </div>
    </section>
  )
}
