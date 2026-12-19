import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer({ enlaces }) {
  return (
    <footer className="pie">
      <Link to="/" className="pie-marca">
        <span className="placa"><img src="/img/logo-264.webp" alt="" width="264" height="261" loading="lazy" /></span>
        <span><strong>ADIESTRAMIENTO MONTESUMA</strong> Costa Rica</span>
      </Link>
      <nav className="pie-enlaces" aria-label="Pie de página">
        {enlaces.map(([texto, href]) => <Link key={href} to={href}>{texto}</Link>)}
      </nav>
      <div className="pie-creditos">
        <p>© 2026 Adiestramiento Montesuma. Todos los derechos reservados.</p>
        <p>Diseñado y desarrollado por <a href="https://www.arielangulo.com">Ariel Angulo Méndez</a></p>
      </div>
    </footer>
  )
}
