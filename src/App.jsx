import { useEffect, useLayoutEffect, useRef } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { SEO, NO_ENCONTRADA, canonica } from './data/seo'
import { paginaLista } from './components/transicion'
import { desplazar, iniciarMovimiento, saltar } from './components/movimiento'
import Navbar from './components/Navbar'
import BarraMovil from './components/BarraMovil'
import Home from './pages/Home'
import Rastreo from './pages/Rastreo'
import Proteccion from './pages/Proteccion'
import Obediencia from './pages/Obediencia'
import NoEncontrada from './pages/NoEncontrada'

// Al navegar sin recargar: posición, foco, título, descripción y canonical
function useNavegacion(main) {
  const { pathname, hash, key } = useLocation()
  const tipo = useNavigationType()
  const primera = useRef(true)
  const anterior = useRef(pathname)

  useLayoutEffect(() => {
    if (primera.current) {
      primera.current = false
      return
    }
    const mismaPagina = anterior.current === pathname
    anterior.current = pathname
    const seo = SEO[pathname] ?? NO_ENCONTRADA
    document.title = seo.title
    document.querySelector('meta[name=description]')?.setAttribute('content', seo.description)
    document.querySelector('link[rel=canonical]')?.setAttribute('href', canonica(pathname))

    if (tipo === 'POP') {
      paginaLista()
      return
    }
    if (hash) {
      const destino = document.getElementById(hash.slice(1))
      if (destino) (mismaPagina ? desplazar : saltar)(destino)
    } else {
      saltar()
      main.current?.focus({ preventScroll: true })
    }
    paginaLista()
  }, [pathname, hash, key, tipo, main])
}

export default function App() {
  const main = useRef(null)
  useNavegacion(main)
  useEffect(() => { iniciarMovimiento() }, [])

  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <main id="contenido" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rastreo" element={<Rastreo />} />
          <Route path="/proteccion" element={<Proteccion />} />
          <Route path="/obediencia" element={<Obediencia />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
      <BarraMovil />
    </>
  )
}
