import { useEffect } from 'react'

// Entrada de fotos y textos marcados con data-entra. El HTML llega visible: solo se esconde
// lo que todavía está más abajo de la pantalla, así que sin JS o con movimiento reducido
// se lee igual.
export function useEntradas(ruta) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const debajo = (el) => el.getBoundingClientRect().top > innerHeight
    // Si la sección entera está abajo no hace falta medir lo de adentro
    const lista = [...document.querySelectorAll('main > *')].flatMap((seccion) => {
      const marcados = [...seccion.querySelectorAll('[data-entra]')]
      return debajo(seccion) ? marcados : marcados.filter(debajo)
    })
    const ver = new IntersectionObserver((entradas) => {
      for (const { isIntersecting, boundingClientRect, target } of entradas) {
        if (!isIntersecting && boundingClientRect.top > 0) continue
        ver.unobserve(target)
        target.classList.add('llega')
        target.classList.remove('espera')
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    lista.forEach((el) => { el.classList.add('espera'); ver.observe(el) })
    return () => { ver.disconnect(); lista.forEach((el) => el.classList.remove('espera', 'llega')) }
  }, [ruta])
}
