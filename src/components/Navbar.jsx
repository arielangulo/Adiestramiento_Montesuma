import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { MdExpandMore } from 'react-icons/md'
import { TELEFONO, TEL_HREF } from '../data/contacto'
import './Navbar.css'

const servicios = [
  { label: 'Rastreo', href: '/rastreo', desc: 'Tracking & búsqueda' },
  { label: 'Protección', href: '/proteccion', desc: 'Guardia y trabajo de mordida' },
  { label: 'Obediencia', href: '/obediencia', desc: 'Control y comunicación' },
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

  useEffect(() => {
    const alBajar = () => setBajo(window.scrollY > 60)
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
      <Link to="/" className="placa nav-placa" onClick={alInicio}>
        <img src="/img/logo-264.webp" alt="Adiestramiento Montesuma, inicio" width="264" height="261" />
      </Link>

      <nav className="nav-enlaces" aria-label="Principal">
        <div className="nav-servicios" ref={desplegable}>
          <button type="button" ref={boton} aria-expanded={abierto} aria-controls="nav-lista" onClick={() => setAbierto(!abierto)}>
            Servicios <MdExpandMore aria-hidden="true" />
          </button>
          <div className="nav-lista" id="nav-lista" hidden={!abierto}>
            <p>Nuestros Servicios</p>
            {servicios.map((s) => (
              <Link key={s.href} to={s.href} onClick={cerrar}>
                <strong>{s.label}</strong> <span>{s.desc}</span>
              </Link>
            ))}
          </div>
        </div>
        {secciones.map(([t, href]) => <Link key={href} to={href}>{t}</Link>)}
        <a className="nav-tel" href={TEL_HREF}>{TELEFONO}</a>
        <Link className="btn" to="/#contacto">Contáctenos</Link>
      </nav>

      <button type="button" className="nav-hamburguesa" aria-label="Menú" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        <FaBars aria-hidden="true" />
      </button>

      <dialog className="menu" ref={menu} aria-label="Menú">
        <div className="menu-cabeza">
          <p><strong>MONTESUMA</strong> Costa Rica</p>
          <button type="button" className="nav-hamburguesa" aria-label="Cerrar menú" onClick={cerrar}><FaTimes aria-hidden="true" /></button>
        </div>
        <nav aria-label="Menú móvil">
          <p>Servicios de Entrenamiento</p>
          {servicios.map((s) => <Link key={s.href} to={s.href} onClick={cerrar}>{s.label}</Link>)}
          <hr />
          {secciones.map(([t, href]) => <Link key={href} to={href} onClick={cerrar}>{t}</Link>)}
          <Link to="/#contacto" onClick={cerrar}>Contáctenos</Link>
        </nav>
      </dialog>
    </header>
  )
}
