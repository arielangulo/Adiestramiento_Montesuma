import { Link } from 'react-router-dom'
import Foto from '../components/Foto'
import './Servicios.css'

const servicios = [
  {
    title: 'Rastreo', href: '/rastreo',
    foto: { n: 'portada-rastreo', alt: 'Adiestrador guía a un perro negro que sigue un rastro sobre el zacate' },
    desc: 'Seguimiento de rastros olfativos en distintas superficies. Formación deportiva IGP, búsqueda y rescate, y trabajo policial.',
    items: ['Rastreo en zacate y tierra', 'Búsqueda y rescate', 'Competencia IGP/IPO', 'Condiciones adversas'],
  },
  {
    title: 'Protección', href: '/proteccion',
    foto: { n: 'portada-proteccion', alt: 'Pastor alemán muerde la manga del ayudante' },
    desc: '¿Quiere un perro que muerda, o un perro entrenado? Formamos perros de protección real: controlados, obedientes y capaces.',
    items: ['Protección personal y familiar', 'Trabajo de mordida IGP', 'Control total bajo presión', 'Guardia perimetral'],
    tagline: '¿Quiere un perro que muerda o un perro entrenado?',
  },
  {
    title: 'Obediencia', href: '/obediencia',
    foto: { n: 'portada-obediencia', alt: 'Perro blanco camina pegado a la pierna del adiestrador, mirándolo' },
    desc: 'La base de todo gran perro. Construimos comunicación real entre dueño y perro, logrando respuestas confiables en cualquier ambiente.',
    items: ['Obediencia básica y avanzada', 'Control de impulsos', 'Talón libre y distancia', 'Competencia deportiva'],
  },
]

export default function Servicios() {
  return (
    <section className="bloque servicios" id="servicios">
      <div className="cabeza grilla" data-entra>
        <h2 className="titulo">Formación Profesional</h2>
        <div className="cabeza-apoyo">
          <p className="lema">Tres disciplinas. Un estándar. Resultados que transforman.</p>
          <p className="etiqueta">Nuestros Servicios de Entrenamiento</p>
        </div>
      </div>
      <div className="tarjetas">
        {servicios.map((s, i) => (
          <article className="tarjeta" key={s.href} data-entra style={{ '--i': i }}>
            <div className="foto tarjeta-foto">
              <Foto {...s.foto} sizes="(max-width: 820px) 100vw, 30vw" />
              <h3>{s.title}</h3>
            </div>
            <div className="tarjeta-texto">
              {s.tagline && <p className="lema">{s.tagline}</p>}
              <p>{s.desc}</p>
            </div>
            <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            <p><Link className="enlace" to={s.href} aria-label={`Ver servicio completo: ${s.title}`}>Ver servicio completo</Link></p>
          </article>
        ))}
      </div>
    </section>
  )
}
