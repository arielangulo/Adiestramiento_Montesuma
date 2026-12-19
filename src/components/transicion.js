// Transición entre páginas: la foto del servicio crece hasta volverse la portada de su página.
let alLlegar = null

// App avisa cuando la ruta nueva ya está en el DOM
export const paginaLista = () => { alLlegar?.(); alLlegar = null }

export function irConFoto(evento, navigate, href, foto) {
  const normal = evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.button !== 0
  if (normal || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  evento.preventDefault()
  foto.style.viewTransitionName = 'foto-servicio'
  document.startViewTransition(async () => {
    const lista = new Promise((r) => { alLlegar = r })
    navigate(href)
    await lista
    foto.style.viewTransitionName = ''
    // La portada nueva debe estar decodificada; si tarda, se sigue sin ella
    const img = document.querySelector('.hero-media img')
    await Promise.race([img?.decode().catch(() => {}), new Promise((r) => setTimeout(r, 400))])
  })
}
