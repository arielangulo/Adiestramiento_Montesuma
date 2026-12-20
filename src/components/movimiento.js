// Scroll suave y respuesta al puntero. Solo en escritorio con mouse y sin "reducir movimiento":
// en el celular ni se descarga.
let lenis = null

export async function iniciarMovimiento() {
  if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
  const [{ default: Lenis }, { default: puntero }] = await Promise.all([import('lenis'), import('./puntero')])
  lenis = new Lenis({ autoRaf: true, lerp: 0.115 })
  puntero()
}

// Lleva a un elemento o a una posición, con Lenis si está activo
export function desplazar(destino) {
  if (lenis) lenis.scrollTo(destino, { duration: 1.1 })
  else if (destino instanceof Element) destino.scrollIntoView()
  else window.scrollTo({ top: destino })
}

// Cambio de página: al destino (o arriba) de una vez, sin animar
export function saltar(destino = 0) {
  if (lenis) {
    lenis.resize() // todavía tiene el alto de la página anterior
    lenis.scrollTo(destino, { immediate: true, force: true })
  } else if (destino instanceof Element) destino.scrollIntoView({ behavior: 'instant' })
  else window.scrollTo({ top: destino, behavior: 'instant' })
}
