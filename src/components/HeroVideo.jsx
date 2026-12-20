import { useEffect, useRef, useState } from 'react'
import Foto from './Foto'

// Video corto sin controles: dura menos de 5 segundos, se reproduce una vez al entrar
// en pantalla y se desvanece a la foto fija (por eso no necesita botón de pausa, WCAG 2.2.2).
// Se pausa al salir, y no existe si la persona pidió menos movimiento o ahorro de datos.
export default function HeroVideo({ src, poster, alt, pos, posMovil, prioridad = true }) {
  const marco = useRef(null)
  const [cerca, setCerca] = useState(false)
  const [listo, setListo] = useState(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    let espera
    const ver = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      ver.disconnect()
      setCerca(true)
    }, { rootMargin: '300px' })
    const empezar = () => { espera = setTimeout(() => ver.observe(marco.current), 600) }
    if (document.readyState === 'complete') empezar()
    else addEventListener('load', empezar, { once: true })
    return () => { removeEventListener('load', empezar); clearTimeout(espera); ver.disconnect() }
  }, [])

  useEffect(() => {
    if (!cerca) return
    const v = marco.current.querySelector('video')
    const ver = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.35) v.play().catch(() => {})
      else v.pause()
    }, { threshold: [0, 0.35] })
    ver.observe(marco.current)
    return () => ver.disconnect()
  }, [cerca])

  return (
    <div className="marco-video" ref={marco}>
      <Foto n={poster} alt={alt} pos={pos} posMovil={posMovil} sizes="(max-width: 960px) 125vh, 100vw" prioridad={prioridad} />
      {cerca && (
        <video
          src={src} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}
          className={listo ? 'hero-video listo' : 'hero-video'}
          style={{ '--pos': pos, '--pos-movil': posMovil ?? pos }}
          onPlaying={() => setListo(true)}
          onEnded={() => setListo(false)}
        />
      )}
    </div>
  )
}
