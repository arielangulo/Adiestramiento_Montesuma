import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Foto from '../components/Foto'
import Hero from '../components/Hero'
import fotos from '../data/fotos.json'

export default function NoEncontrada() {
  return (
    <>
      <Hero titulo="404" rotulo="Rastreo · Protección · Obediencia" media={<Foto n="campo-panorama" alt="" prioridad />} proporcion={fotos['campo-panorama'].h / fotos['campo-panorama'].w}>
        <Link className="btn" to="/#servicios">Ver Servicios</Link>
        <Link className="btn btn-linea" to="/#contacto">Contáctenos</Link>
      </Hero>
      <Footer />
    </>
  )
}
