import Foto from '../components/Foto'
import Rastro from '../components/Rastro'
import './Equipo.css'

const equipo = [
  {
    nombre: 'John Meneses',
    cargo: 'Director & Adiestrador Principal',
    foto: { n: 'john', alt: 'John Meneses agachado junto a un pastor alemán' },
    bio: 'Más de 30 años formando perros de trabajo bajo estándares IGP/IPO internacionales. Especialista en rastreo, protección y obediencia de alto rendimiento. Ha entrenado perros para protección personal, guardia perimetral y competición deportiva a nivel nacional.',
  },
  {
    nombre: 'Steven Perdomo',
    cargo: 'Adiestrador & Entrenador de Campo',
    foto: { n: 'steven', alt: 'Steven Perdomo trabaja la marcha con un pastor alemán', pos: '40% 20%' },
    bio: 'Especialista en trabajo de campo y protección deportiva. Maneja las sesiones de mordida, los ejercicios de campo abierto y la supervisión diaria de los perros en hotelería. Amplia experiencia en lectura canina y trabajo con razas de alto drive.',
  },
]

export default function Equipo() {
  return (
    <section className="equipo tramo" id="equipo">
      <Rastro lado="R" gira />
      <div className="cabeza">
        <h2>NUESTRO EQUIPO</h2>
        <div>
          <p>Dos profesionales. Un solo estándar.</p>
          <p className="etiqueta">Las Personas Detrás del Resultado</p>
        </div>
      </div>
      {equipo.map((p) => (
        <article className="persona" key={p.nombre}>
          <div className="foto"><Foto {...p.foto} sizes="(max-width: 960px) 85vw, 40vw" /></div>
          <div>
            <h3>{p.nombre}</h3>
            <p className="etiqueta">{p.cargo}</p>
            <p className="persona-bio">{p.bio}</p>
          </div>
        </article>
      ))}
      <blockquote className="titulo cita">
        Un perro mal entrenado no es culpa del perro.{' '}
        <strong>Es responsabilidad del entrenador.</strong>
      </blockquote>
    </section>
  )
}
