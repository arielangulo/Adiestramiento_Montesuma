import Foto from '../components/Foto'
import './Resultados.css'

const fotos = [
  { n: 'galeria-proteccion', alt: 'Perro lanzándose desde una rampa contra el ayudante en una sesión de protección', sizes: '(max-width: 820px) 100vw, 55vw' },
  { n: 'cachorro-aporte', alt: 'Cachorro de pastor alemán mordisquea un aporte de madera', pos: '50% 70%', sizes: '(max-width: 820px) 100vw, 40vw' },
  { n: 'galeria-malinois', alt: 'Malinois salta sobre una lona de Adiestramiento Montesuma', sizes: '(max-width: 820px) 50vw, 20vw' },
  { n: 'obediencia-negro-heel', alt: 'Perro negro marcha junto al adiestrador en ejercicio de talón', pos: '50% 12%', sizes: '(max-width: 820px) 50vw, 20vw' },
]

export default function Resultados() {
  return (
    <section className="bloque negro diferida" style={{ '--alto': '1014px' }}>
      <h2 className="titulo resultados-titulo" data-entra>Nuestros resultados hablan por sí solos</h2>
      <div className="galeria">
        {fotos.map((f, i) => <div className="foto" key={f.n} data-entra style={{ '--i': i }}><Foto {...f} /></div>)}
      </div>
    </section>
  )
}
