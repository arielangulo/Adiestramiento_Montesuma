import { Link } from 'react-router-dom'
import Foto from '../components/Foto'
import Puntos from '../components/Puntos'
import { WHATSAPP } from '../data/contacto'
import './Hoteleria.css'

const features = [
  ['Instalaciones Seguras', 'Espacios diseñados para el descanso y la seguridad del perro durante toda su estadía. Sin hacinamiento, sin descuido.'],
  ['Supervisión Permanente', 'Personal capacitado presente todo el tiempo. Su perro no queda solo ni desatendido en ningún momento.'],
  ['Actividad Diaria', 'Rutinas de ejercicio y movimiento diario para que su perro se mantenga activo, sin estrés acumulado por encierro.'],
  ['Reportes al Dueño', 'Le informamos sobre el estado de su perro durante la estadía. Usted sabe cómo está su animal en todo momento.'],
]

export default function Hoteleria() {
  return (
    <section className="bloque hotel diferida" style={{ '--alto': '1567px' }} id="hoteleria">
      <div className="hotel-arriba grilla">
        <div className="hotel-foto foto" data-entra><Foto n="dog-resting" alt="Pastor alemán echado sobre el zacate, atento" sizes="(max-width: 820px) 100vw, 62vw" /></div>
        <div className="hotel-texto" data-entra style={{ '--i': 1 }}>
          <p className="etiqueta">Servicio de Hotelería Canina</p>
          <h2 className="titulo">Hotel Canino Montesuma</h2>
          <p className="lema">Su perro no es una mascota más. Lo tratamos como lo que es.</p>
          <p>
            Cuando usted no puede estar, nosotros nos encargamos. Ofrecemos hospedaje
            canino profesional con el mismo nivel de cuidado y exigencia que aplicamos
            en nuestro adiestramiento.
          </p>
          <p className="hotel-sello"><strong>24/7</strong> <span>Supervisión<br />Garantizada</span></p>
          <div className="acciones">
            <Link className="btn" to="/#contacto">Reservar estadía</Link>
            <a className="btn btn-linea" href={WHATSAPP.directo} target="_blank" rel="noreferrer">Consultar disponibilidad</a>
          </div>
        </div>
      </div>
      <Puntos lista={features} />
    </section>
  )
}
