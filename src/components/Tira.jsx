import { useEffect, useRef } from 'react'
import Rastro from './Rastro'
import './Tira.css'

const palabras = ['RASTREO', 'PROTECCIÓN', 'OBEDIENCIA']

// La tira avanza sola, acelera con el scroll y va para el mismo lado que la persona.
// Si nadie se mueve se detiene antes de 5 segundos (WCAG 2.2.2) y arranca con el próximo scroll.
export default function Tira() {
  const marco = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fila = marco.current.querySelector('.tira-fila')
    let x = 0, antes = 0, y = scrollY, impulso = 0, lado = 1, quieta = 0, cuadro = 0

    const paso = (t) => {
      const dt = Math.min(t - antes, 50) / 1000
      antes = t
      const dy = scrollY - y
      y = scrollY
      if (dy) { lado = Math.sign(dy); quieta = t }
      impulso += (Math.min(Math.abs(dy) * 14, 900) - impulso) * Math.min(dt * 5, 1)
      const calma = Math.max(0, 1 - Math.max(0, t - quieta - 3200) / 1500)
      const ancho = fila.firstElementChild.offsetWidth
      x = (x + (110 * calma + impulso) * lado * dt + ancho) % ancho
      fila.style.transform = `translateX(${-x}px)`
      cuadro = calma || impulso > 1 ? requestAnimationFrame(paso) : 0
    }
    const arrancar = () => {
      if (cuadro) return
      antes = quieta = performance.now()
      cuadro = requestAnimationFrame(paso)
    }
    const ver = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        y = scrollY
        arrancar()
        addEventListener('scroll', arrancar, { passive: true })
      } else {
        removeEventListener('scroll', arrancar)
        cancelAnimationFrame(cuadro)
        cuadro = 0
      }
    })
    ver.observe(marco.current)
    return () => { ver.disconnect(); removeEventListener('scroll', arrancar); cancelAnimationFrame(cuadro) }
  }, [])

  return (
    <div className="tira crema tramo" ref={marco} aria-hidden="true">
      <div className="tira-fila">
        {[0, 1, 2].map((n) => <span key={n}>{palabras.map((p) => <span key={p}>{p}<i> · </i></span>)}</span>)}
      </div>
      <Rastro />
    </div>
  )
}
