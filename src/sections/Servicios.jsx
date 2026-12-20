import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdArrowForward } from 'react-icons/md'
import Foto from '../components/Foto'
import HeroVideo from '../components/HeroVideo'
import Rastro from '../components/Rastro'
import Titulo from '../components/Titulo'
import { irConFoto } from '../components/transicion'
import './Servicios.css'

const servicios = [
  {
    title: 'Rastreo', href: '/rastreo', e: 6.3, em: 5.16, wm: 100, lado: 'L',
    media: <Foto n="dog-tracking" alt="Adiestrador guía a un perro negro que sigue un rastro sobre el zacate" pos="0% 100%" posMovil="64% 50%" sizes="(max-width: 960px) 190vw, 100vw" />,
    desc: 'Seguimiento de rastros olfativos en distintas superficies. Formación deportiva IGP, búsqueda y rescate, y trabajo policial.',
    items: ['Rastreo en zacate y tierra', 'Búsqueda y rescate', 'Competencia IGP/IPO', 'Condiciones adversas'],
  },
  {
    title: 'Protección', href: '/proteccion', e: 8.55, em: 6.09, wm: 85, lado: 'R',
    media: <Foto n="dog-proteccion" alt="Perro lanzándose desde una rampa contra el ayudante en una sesión de protección" pos="50% 30%" posMovil="50% 40%" sizes="(max-width: 960px) 100vw, 60vw" />,
    desc: '¿Quiere un perro que muerda, o un perro entrenado? Formamos perros de protección real: controlados, obedientes y capaces.',
    items: ['Protección personal y familiar', 'Trabajo de mordida IGP', 'Control total bajo presión', 'Guardia perimetral'],
    tagline: '¿Quiere un perro que muerda o un perro entrenado?',
  },
  {
    title: 'Obediencia', href: '/obediencia', e: 8.02, em: 5.76, wm: 85, lado: 'L',
    media: <HeroVideo src="/video/obediencia.mp4" poster="poster-obediencia" alt="Adiestrador con un perro negro en posición de talón" pos="50% 20%" posMovil="53% 50%" prioridad={false} />,
    desc: 'La base de todo gran perro. Construimos comunicación real entre dueño y perro, logrando respuestas confiables en cualquier ambiente.',
    items: ['Obediencia básica y avanzada', 'Control de impulsos', 'Talón libre y distancia', 'Competencia deportiva'],
  },
]

function Servicio({ s, numero }) {
  const foto = useRef(null)
  const navigate = useNavigate()
  return (
    <article className={`servicio servicio-${numero} tramo${numero === 2 ? ' crema' : ''}`}>
      {/* Ventana al fondo: la foto queda fija en la pantalla mientras el texto avanza encima */}
      <div className="servicio-ventana">
        <div className="servicio-fija">
          <div className="foto servicio-foto" ref={foto}>{s.media}</div>
        </div>
      </div>
      <Rastro lado={s.lado} gira={numero > 1} />
      <Titulo as="h3" letras lineas={[s.title]} e={s.e} em={s.em} wm={s.wm} />
      <div className="servicio-cuerpo">
        <div className="servicio-texto">
          {s.tagline && <p className="fuerte">{s.tagline}</p>}
          <p>{s.desc}</p>
        </div>
        <div className="servicio-lista">
          <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
          <Link className="btn" to={s.href} aria-label={`Ver servicio completo: ${s.title}`} onClick={(ev) => { irConFoto(ev, navigate, s.href, foto.current) }}>
            Ver servicio completo <MdArrowForward aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Servicios() {
  return (
    <section id="servicios">
      <div className="servicios-cabeza tramo">
        <Rastro />
        <Titulo lineas={['FORMACIÓN', 'PROFESIONAL']} e={9.23} em={5.84} wm={75} />
        <div>
          <p className="grande">Tres disciplinas. Un estándar. Resultados que transforman.</p>
          <p className="etiqueta">Nuestros Servicios de Entrenamiento</p>
        </div>
      </div>
      {servicios.map((s, i) => <Servicio key={s.href} s={s} numero={i + 1} />)}
    </section>
  )
}
