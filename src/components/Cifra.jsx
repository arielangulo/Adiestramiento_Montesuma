import { useEffect, useRef } from 'react'

// Cuenta hasta el valor la primera vez que entra en pantalla. El HTML ya trae el valor
// final: sin JS o con movimiento reducido se lee igual.
export default function Cifra({ valor }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight) return
    const [, antes, fin, despues] = valor.match(/^(\D*)(\d+)(\D*)$/)
    let cuadro
    const ver = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      ver.disconnect()
      let inicio
      const paso = (t) => {
        inicio ??= t
        const p = Math.min((t - inicio) / 1100, 1)
        el.textContent = antes + Math.round(fin * (1 - (1 - p) ** 4)) + despues
        if (p < 1) cuadro = requestAnimationFrame(paso)
      }
      cuadro = requestAnimationFrame(paso)
    }, { threshold: 0.4 })
    ver.observe(el)
    return () => { ver.disconnect(); cancelAnimationFrame(cuadro); el.textContent = valor }
  }, [valor])

  return <strong ref={ref}>{valor}</strong>
}
