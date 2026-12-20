import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MdExpandMore } from 'react-icons/md'
import { TELEFONO, TEL_HREF } from '../data/contacto'
import './Navbar.css'

const servicios = [
  ['Rastreo', '/rastreo', 'Tracking & búsqueda'],
  ['Protección', '/proteccion', 'Guardia y trabajo de mordida'],
  ['Obediencia', '/obediencia', 'Control y comunicación'],
]

const secciones = [
  ['Hotelería', '/#hoteleria'],
  ['Nuestro Campo', '/#campo'],
]

export default function Navbar() {
  const [bajo, setBajo] = useState(false)
  const [abierto, setAbierto] = useState(false)
  const desplegable = useRef(null)
  const boton = useRef(null)
  const menu = useRef(null)
  const { pathname } = useLocation()
  const enPortada = pathname === '/'

  useEffect(() => {
    const alBajar = () => setBajo(window.scrollY > 40)
    alBajar()
    addEventListener('scroll', alBajar, { passive: true })
    return () => removeEventListener('scroll', alBajar)
  }, [])

  useEffect(() => {
    if (!abierto) return
    const fuera = (e) => { if (!desplegable.current?.contains(e.target)) setAbierto(false) }
    const escape = (e) => { if (e.key === 'Escape') { setAbierto(false); boton.current?.focus() } }
    document.addEventListener('pointerdown', fuera)
    document.addEventListener('focusin', fuera)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', fuera)
      document.removeEventListener('focusin', fuera)
      document.removeEventListener('keydown', escape)
    }
  }, [abierto])

  const cerrar = () => { setAbierto(false); menu.current?.close() }
  const alInicio = () => {
    cerrar()
    if (pathname === '/') window.scrollTo({ top: 0 })
  }

  return (
    <header className={bajo ? 'nav nav-bajo' : 'nav'}>
      <Link to="/" className="nav-logo" onClick={alInicio}>
        <img src="/img/logo-264.webp" alt="Adiestramiento Montesuma, inicio" width="264" height="261" />
      </Link>

      <nav className="nav-enlaces" aria-label="Principal">
        {!enPortada && <Link to="/">Inicio</Link>}
        <div className="nav-servicios" ref={desplegable}>
          <button type="button" ref={boton} aria-expanded={abierto} aria-controls="nav-lista" onClick={() => setAbierto(!abierto)}>
            Servicios <MdExpandMore aria-hidden="true" />
          </button>
          <div className="nav-lista" id="nav-lista" hidden={!abierto}>
            <p>Nuestros Servicios</p>
            {servicios.map(([nombre, href, desc]) => (
              <Link key={href} to={href} onClick={cerrar}><strong>{nombre}</strong> <span>{desc}</span></Link>
            ))}
          </div>
        </div>
        {secciones.map(([t, href]) => <Link key={href} to={href}>{t}</Link>)}
        <a href={TEL_HREF}>{TELEFONO}</a>
        <Link className="nav-cta" to="/#contacto">Contáctenos</Link>
      </nav>

      <button type="button" className="nav-menu" aria-label="Menú" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><i /><i /></button>

      <dialog className="menu" ref={menu} aria-label="Menú">
        <div className="menu-cabeza">
          <p><strong>Montesuma</strong> Costa Rica</p>
          <button type="button" className="nav-menu nav-cerrar" aria-label="Cerrar menú" onClick={cerrar}><i /><i /></button>
        </div>
        <nav aria-label="Menú móvil">
          {!enPortada && <><Link to="/" onClick={cerrar}>Inicio</Link><hr /></>}
          <p>Servicios de Entrenamiento</p>
          {servicios.map(([nombre, href]) => <Link key={href} to={href} onClick={cerrar}>{nombre}</Link>)}
          <hr />
          {secciones.map(([t, href]) => <Link key={href} to={href} onClick={cerrar}>{t}</Link>)}
          <Link to="/#contacto" onClick={cerrar}>Contáctenos</Link>
        </nav>
      </dialog>
    </header>
  )
}
