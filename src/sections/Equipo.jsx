import Foto from '../components/Foto'
import Rastro from '../components/Rastro'
import Titulo from '../components/Titulo'
import './Equipo.css'

const equipo = [
  {
    nombre: ['John', 'Meneses'], clave: 'john',
    cargo: 'Director & Adiestrador Principal',
    foto: { n: 'john', alt: 'John Meneses agachado junto a un pastor alemán' },
    bio: 'Más de 30 años formando perros de trabajo bajo estándares IGP/IPO internacionales. Especialista en rastreo, protección y obediencia de alto rendimiento. Ha entrenado perros para protección personal, guardia perimetral y competición deportiva a nivel nacional.',
  },
  {
    nombre: ['Steven', 'Perdomo'], clave: 'steven',
    cargo: 'Adiestrador & Entrenador de Campo',
    foto: { n: 'steven', alt: 'Steven Perdomo trabaja la marcha con un pastor alemán', pos: '40% 20%' },
    bio: 'Especialista en trabajo de campo y protección deportiva. Maneja las sesiones de mordida, los ejercicios de campo abierto y la supervisión diaria de los perros en hotelería. Amplia experiencia en lectura canina y trabajo con razas de alto drive.',
  },
]

export default function Equipo() {
  return (
    <>
      <section className="equipo tramo crema" id="equipo">
        <Rastro gira />
        <Titulo lineas={[['NUESTRO', 'EQUIPO']]} e={11.62} em={5.28} wm={100} parte={0.72} parteMovil={0.88} />
        <div className="equipo-sub">
          <p className="grande">Dos profesionales. Un solo estándar.</p>
          <p className="etiqueta">Las Personas Detrás del Resultado</p>
        </div>
        {equipo.map((p) => (
          <article className={`persona persona-${p.clave}`} key={p.clave}>
            <div className="foto descubre"><Foto {...p.foto} sizes="(max-width: 960px) 100vw, 55vw" /></div>
            <div className="persona-texto">
              <Titulo as="h3" lineas={p.nombre} e={6.65} em={4.75} wm={85} parteMovil={0.72} />
              <p className="etiqueta">{p.cargo}</p>
              <p className="persona-bio">{p.bio}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="cita tramo">
        <Rastro lado="R" gira />
        <blockquote>
          <Titulo as="p" lineas={['Un perro mal', 'entrenado no es', 'culpa del perro.']} e={[9.8, 12.4, 12.2]} em={[6.09, 7.63, 7.6]} wm={75} parte={0.56} parteMovil={0.8} />
          <Titulo as="p" className="cita-cierre" lineas={['Es responsabilidad', 'del entrenador.']} e={[14.25, 12.25]} em={[7.54, 7.63]} wm={[62, 75]} parte={0.56} parteMovil={0.8} />
        </blockquote>
      </section>
    </>
  )
}
