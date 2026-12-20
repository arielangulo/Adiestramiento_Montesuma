import Foto from '../components/Foto'
import './Equipo.css'

const equipo = [
  {
    nombre: 'John Meneses',
    cargo: 'Director & Adiestrador Principal',
    foto: { n: 'retrato-john', alt: 'John Meneses agachado junto a un pastor alemán' },
    bio: 'Más de 30 años formando perros de trabajo bajo estándares IGP/IPO internacionales. Especialista en rastreo, protección y obediencia de alto rendimiento. Ha entrenado perros para protección personal, guardia perimetral y competición deportiva a nivel nacional.',
  },
  {
    nombre: 'Steven Perdomo',
    cargo: 'Adiestrador & Entrenador de Campo',
    foto: { n: 'retrato-steven', alt: 'Steven Perdomo trabaja la marcha con un pastor alemán' },
    bio: 'Especialista en trabajo de campo y protección deportiva. Maneja las sesiones de mordida, los ejercicios de campo abierto y la supervisión diaria de los perros en hotelería. Amplia experiencia en lectura canina y trabajo con razas de alto drive.',
  },
]

export default function Equipo() {
  return (
    <section className="bloque equipo grilla diferida" style={{ '--alto': '1008px' }} id="equipo">
      <div className="equipo-cabeza" data-entra>
        <h2 className="titulo">Nuestro Equipo</h2>
        <p className="lema">Dos profesionales. Un solo estándar.</p>
        <p className="etiqueta">Las Personas Detrás del Resultado</p>
      </div>
      {equipo.map((p, i) => (
        <article className="persona" key={p.nombre} data-entra style={{ '--i': i + 1 }}>
          <div className="foto"><Foto {...p.foto} sizes="(max-width: 820px) 44vw, 30vw" /></div>
          <div className="persona-nombre">
            <h3>{p.nombre}</h3>
            <p className="etiqueta">{p.cargo}</p>
          </div>
          <p className="persona-bio">{p.bio}</p>
        </article>
      ))}
    </section>
  )
}
