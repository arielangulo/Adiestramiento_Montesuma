// Botones que siguen un poco al mouse y fotos con leve profundidad
const FOTOS = '.portada,.servicio,.con-foto,.persona .foto,.resultados-fila .foto'

export default function puntero() {
  let boton = null
  let foto = null

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !(e.target instanceof Element)) return
    const b = e.target.closest('.btn')
    if (b !== boton) {
      if (boton) boton.style.translate = ''
      boton = b
    }
    if (b) {
      const r = b.getBoundingClientRect()
      b.style.translate = `${((e.clientX - r.left) / r.width - 0.5) * 14}px ${((e.clientY - r.top) / r.height - 0.5) * 10}px`
    }
    const f = e.target.closest(FOTOS)
    if (f !== foto) {
      foto?.style.removeProperty('--mx')
      foto?.style.removeProperty('--my')
      foto = f
    }
    if (f) {
      const r = f.getBoundingClientRect()
      f.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3))
      f.style.setProperty('--my', (((e.clientY - Math.max(r.top, 0)) / Math.min(r.height, innerHeight) - 0.5) * 2).toFixed(3))
    }
  }, { passive: true })
}
