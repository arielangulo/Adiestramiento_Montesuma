import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Foto from '../components/Foto'
import Rastro from '../components/Rastro'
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
        titulo={['ADIESTRAMIENTO', 'MONTESUMA']}
        media={<Foto n="dog-hero-flipped" movil="dog-hero-movil" alt="Pastor alemán de perfil, firme y atento, en el campo de entrenamiento" pos="60% 0" posMovil="50% 0" prioridad />}
      >
        <p className="hero-sub">Rastreo · Protección · Obediencia</p>
        <p className="hero-desc">
          Transformamos perros en compañeros extraordinarios. Metodología profesional. Resultados reales. Desde Costa Rica para el mundo.
        </p>
        <div className="hero-ctas">
          <Link className="btn" to="/#servicios">Ver Servicios</Link>
          <Link className="btn btn-linea" to="/#contacto">Contáctenos</Link>
        </div>
      </Hero>
      <div className="cifras tramo">
        <Rastro />
        {cifras.map(([n, t]) => <p key={t}><strong>{n}</strong> <span>{t}</span></p>)}
      </div>
    </>
  )
}
