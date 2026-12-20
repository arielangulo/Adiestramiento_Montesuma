import { Link } from 'react-router-dom'
import Foto from '../components/Foto'
import Hero from '../components/Hero'
import './Portada.css'

const cifras = [
  ['+30', 'Años de Experiencia'],
  ['3', 'Especialidades'],
  ['100%', 'Compromiso'],
]

export default function Portada() {
  return (
    <>
      <Hero
        titulo="Adiestramiento Montesuma"
        texto="Transformamos perros en compañeros extraordinarios. Metodología profesional. Resultados reales. Desde Costa Rica para el mundo."
        media={<Foto n="dog-hero" movil="dog-hero-movil" alt="Pastor alemán de perfil, firme y atento, en el campo de entrenamiento" sizes="max(100vw, 150vh)" prioridad />}
        className="hero-inicio"
      >
        <Link className="btn" to="/#servicios">Ver Servicios</Link>
        <Link className="btn btn-linea" to="/#contacto">Contáctenos</Link>
      </Hero>
      <div className="bloque cifras grilla">
        {cifras.map(([n, t]) => <p key={t}><strong>{n}</strong> <span>{t}</span></p>)}
      </div>
    </>
  )
}
