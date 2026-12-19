import { Link } from 'react-router-dom'
import { MdArrowForward } from 'react-icons/md'
import Foto from '../components/Foto'
import Rastro from '../components/Rastro'
import './Servicios.css'

const servicios = [
  {
    title: 'Rastreo', href: '/rastreo',
    foto: { n: 'dog-tracking', alt: 'Adiestrador guía a un perro negro que sigue un rastro sobre el zacate', pos: '58% 50%' },
    desc: 'Seguimiento de rastros olfativos en distintas superficies. Formación deportiva IGP, búsqueda y rescate, y trabajo policial.',
    items: ['Rastreo en zacate y tierra', 'Búsqueda y rescate', 'Competencia IGP/IPO', 'Condiciones adversas'],
  },
  {
    title: 'Protección', href: '/proteccion',
    foto: { n: 'dog-proteccion', alt: 'Perro lanzándose desde una rampa contra el ayudante en una sesión de protección', pos: '50% 45%' },
    desc: '¿Quiere un perro que muerda, o un perro entrenado? Formamos perros de protección real: controlados, obedientes y capaces.',
    items: ['Protección personal y familiar', 'Trabajo de mordida IGP', 'Control total bajo presión', 'Guardia perimetral'],
    tagline: '¿Quiere un perro que muerda o un perro entrenado?',
  },
  {
    title: 'Obediencia', href: '/obediencia',
    foto: { n: 'obediencia-blanco-heel', alt: 'Perro blanco camina pegado a la pierna del adiestrador, mirándolo', pos: '50% 4%' },
    desc: 'La base de todo gran perro. Construimos comunicación real entre dueño y perro, logrando respuestas confiables en cualquier ambiente.',
    items: ['Obediencia básica y avanzada', 'Control de impulsos', 'Talón libre y distancia', 'Competencia deportiva'],
  },
]

const resultados = [
  { n: 'dog-jump', alt: 'Perro salta una valla de madera con un aporte en la boca', sizes: '(max-width: 600px) 90vw, 40vw', pos: '50% 35%' },
  { n: 'proteccion-ataque', alt: 'Pastor alemán muerde la manga del ayudante', sizes: '(max-width: 600px) 45vw, 25vw' },
  { n: 'obediencia-negro-heel', alt: 'Perro negro marcha junto al adiestrador en ejercicio de talón', sizes: '(max-width: 600px) 45vw, 25vw', pos: '50% 30%' },
]

export default function Servicios() {
  return (
    <section id="servicios">
      <div className="cabeza tramo">
        <Rastro />
        <h2>FORMACIÓN<br />PROFESIONAL</h2>
        <div>
          <p>Tres disciplinas. Un estándar. Resultados que transforman.</p>
          <p className="etiqueta">Nuestros Servicios de Entrenamiento</p>
        </div>
      </div>

      {servicios.map((s, i) => {
        const lado = i % 2 ? 'R' : 'L'
        return (
          <article className={`fila fila-${lado} servicio tramo`} key={s.href}>
            <Rastro lado={lado} gira={i > 0} />
            <div className="fila-texto">
              <h3>{s.title}</h3>
              {s.tagline && <p className="fuerte">{s.tagline}</p>}
              <p className="tenue">{s.desc}</p>
              <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
              <Link className="btn" to={s.href} aria-label={`Ver servicio completo: ${s.title}`}>
                Ver servicio completo <MdArrowForward aria-hidden="true" />
              </Link>
            </div>
            <div className="foto"><Foto {...s.foto} sizes="(max-width: 960px) 92vw, 58vw" /></div>
          </article>
        )
      })}

      <div className="resultados tramo">
        <Rastro lado="R" gira />
        <h2>NUESTROS RESULTADOS<br />HABLAN POR SÍ SOLOS</h2>
        <div className="resultados-fotos">
          {resultados.map((f) => <div className="foto" key={f.n}><Foto {...f} /></div>)}
        </div>
      </div>
    </section>
  )
}
