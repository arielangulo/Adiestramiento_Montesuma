import { useEffect, useRef, useState } from 'react'
import { MdPause, MdPlayArrow } from 'react-icons/md'
import Foto from './Foto'

// El póster es lo primero que se ve. El video se pide después de cargar la página,
// y nunca si la persona pidió menos movimiento o ahorro de datos.
export default function HeroVideo({ src, poster, alt, pos, posMovil }) {
  const video = useRef(null)
  const [montado, setMontado] = useState(false)
  const [listo, setListo] = useState(false)
  const [pausado, setPausado] = useState(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return
    let espera
    const montar = () => { espera = setTimeout(() => setMontado(true), 600) }
    if (document.readyState === 'complete') montar()
    else addEventListener('load', montar, { once: true })
    return () => { removeEventListener('load', montar); clearTimeout(espera) }
  }, [])

  const alternar = () => {
    const v = video.current
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <>
      <Foto n={poster} alt={alt} pos={pos} posMovil={posMovil} sizes="(max-width: 960px) 125vh, 100vw" prioridad />
      {montado && (
        <video
          ref={video} src={src} autoPlay muted loop playsInline aria-hidden="true"
          className={listo ? 'hero-video listo' : 'hero-video'}
          style={{ '--pos': pos, '--pos-movil': posMovil ?? pos }}
          onPlaying={() => { setListo(true); setPausado(false) }}
          onPause={() => setPausado(true)}
        />
      )}
      {listo && (
        <button type="button" className="hero-pausa" onClick={alternar} aria-label={pausado ? 'Reproducir video' : 'Pausar video'}>
          {pausado ? <MdPlayArrow aria-hidden="true" /> : <MdPause aria-hidden="true" />}
        </button>
      )}
    </>
  )
}
