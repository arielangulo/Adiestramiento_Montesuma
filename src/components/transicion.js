// Transición entre páginas: la foto del servicio crece hasta volverse la portada de su página.
let alLlegar = null

// App avisa cuando la ruta nueva ya está en el DOM
export const paginaLista = () => { alLlegar?.(); alLlegar = null }

// Devuelve true si se encargó de navegar. `alSalir` corre cuando la foto vieja ya se capturó.
export function irConFoto(evento, navigate, href, foto, alSalir) {
  const otraPestana = evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.button !== 0
  if (otraPestana || !foto || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  evento.preventDefault()
  // Solo una foto puede llevar el nombre: si ya estamos en un servicio, su portada lo suelta
  const actual = document.querySelector('.hero-media')
  if (actual) actual.style.viewTransitionName = 'none'
  foto.style.viewTransitionName = 'foto-servicio'
  const transicion = document.startViewTransition(async () => {
    const lista = new Promise((r) => { alLlegar = r })
    alSalir?.()
    navigate(href)
    await lista
    foto.style.viewTransitionName = ''
    if (actual) actual.style.viewTransitionName = ''
    // La portada nueva debe estar decodificada; si tarda, se sigue sin ella
    const img = document.querySelector('.hero-media img')
    await Promise.race([img?.decode().catch(() => {}), new Promise((r) => setTimeout(r, 400))])
  })
  transicion.ready.catch(() => {})
  return true
}
