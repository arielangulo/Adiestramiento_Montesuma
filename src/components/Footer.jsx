import { Link } from 'react-router-dom'
import { TELEFONO, TEL_HREF } from '../data/contacto'
import { Separador } from './Marca'
import './Footer.css'

const servicios = [
  ['Rastreo', '/rastreo'],
  ['Protección', '/proteccion'],
  ['Obediencia', '/obediencia'],
]

const secciones = [
  ['Servicios', '/#servicios'],
  ['Hotelería', '/#hoteleria'],
  ['Nuestro Campo', '/#campo'],
  ['Contacto', '/#contacto'],
]

export default function Footer() {
  return (
    <footer className="bloque pie">
      <div className="pie-arriba grilla">
        <Link to="/" className="pie-marca">
          <img src="/img/logo-264.webp" alt="" width="264" height="261" loading="lazy" />
          <span><strong>Adiestramiento Montesuma</strong> Costa Rica</span>
        </Link>
        <nav className="pie-lista" aria-label="Servicios">
          {servicios.map(([texto, href]) => <Link key={href} to={href}>{texto}</Link>)}
        </nav>
        <nav className="pie-lista" aria-label="Pie de página">
          {secciones.map(([texto, href]) => <Link key={href} to={href}>{texto}</Link>)}
        </nav>
        <div className="pie-contacto">
          <a href={TEL_HREF}>{TELEFONO}</a>
          <p>Lunes – Sábado<br />7:00 AM – 6:00 PM</p>
          <p>Cartago, Costa Rica</p>
        </div>
      </div>
      <Separador />
      <div className="pie-creditos">
        <p>Diseñado y desarrollado por <a className="enlace" href="https://www.arielangulo.com">Ariel Angulo Méndez</a></p>
        <p>© 2026 Adiestramiento Montesuma. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
