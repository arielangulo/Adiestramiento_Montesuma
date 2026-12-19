import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Foto from '../components/Foto'

export default function NoEncontrada() {
  return (
    <Hero titulo={['404']} media={<Foto n="campo-panorama" alt="" prioridad />}>
      <p className="hero-sub">Rastreo · Protección · Obediencia</p>
      <span />
      <div className="hero-ctas">
        <Link className="btn" to="/#servicios">Ver Servicios</Link>
        <Link className="btn btn-linea" to="/#contacto">Contáctenos</Link>
      </div>
    </Hero>
  )
}
