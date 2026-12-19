import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Foto from '../components/Foto'
import Hero from '../components/Hero'
import '../components/ServicePageLayout.css'

export default function NoEncontrada() {
  return (
    <>
      <Hero titulo={{ lineas: ['404'], e: 2.4, em: 1.9, wm: 85, parte: 0.3, parteMovil: 0.6 }} media={<Foto n="campo-panorama" alt="" prioridad />} />
      <div className="sv-barra crema">
        <p className="etiqueta">Rastreo · Protección · Obediencia</p>
        <div className="acciones">
          <Link className="btn" to="/#servicios">Ver Servicios</Link>
          <Link className="btn btn-linea" to="/#contacto">Contáctenos</Link>
        </div>
      </div>
      <Footer />
    </>
  )
}
