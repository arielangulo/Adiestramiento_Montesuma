import { useEffect, useRef } from 'react'

// Títulos que entran al aparecer en pantalla. El HTML llega visible: solo se esconde lo que
// todavía está más abajo, así que sin JS o con movimiento reducido se lee igual.
export function useEntrada(activo = true) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!activo || matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight * 0.9) return
    el.classList.add('espera')
    const ver = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      ver.disconnect()
      el.classList.add('entra')
    }, { rootMargin: '0px 0px -12% 0px' })
    ver.observe(el)
    return () => { ver.disconnect(); el.classList.remove('espera', 'entra') }
  }, [activo])

  return ref
}
