import './Cita.css'

export default function Cita() {
  return (
    <section className="bloque negro cita diferida" style={{ '--alto': '191px' }}>
      <blockquote data-entra>
        <p>Un perro mal entrenado no es culpa del perro.</p>
        <p className="cita-cierre">Es responsabilidad del entrenador.</p>
      </blockquote>
    </section>
  )
}
