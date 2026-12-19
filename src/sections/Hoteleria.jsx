import { Link } from 'react-router-dom'
import Foto from '../components/Foto'
import Rastro from '../components/Rastro'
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
    <section className="fila fila-L hotel tramo" id="hoteleria">
      <Rastro gira />
      <div className="fila-texto">
        <h2>HOTEL<br />CANINO<br />MONTESUMA</h2>
        <p className="etiqueta">Servicio de Hotelería Canina</p>
        <p>
          Cuando usted no puede estar, nosotros nos encargamos. Ofrecemos hospedaje
          canino profesional con el mismo nivel de cuidado y exigencia que aplicamos
          en nuestro adiestramiento.
        </p>
        <p className="fuerte">Su perro no es una mascota más. Lo tratamos como lo que es.</p>
        <div className="datos">
          {features.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
        <div className="acciones">
          <Link className="btn" to="/#contacto">Reservar estadía</Link>
          <a className="btn btn-linea" href={WHATSAPP.directo} target="_blank" rel="noreferrer">Consultar disponibilidad</a>
        </div>
      </div>
      <div className="hotel-fotos">
        <div className="foto"><Foto n="pastor-retrato" alt="Pastor alemán echado sobre el zacate, de frente" sizes="(max-width: 960px) 92vw, 58vw" pos="46% 50%" /></div>
        <div className="foto"><Foto n="dog-cat" alt="Perro sentado con un aporte en la boca junto a un gato" sizes="(max-width: 960px) 46vw, 29vw" pos="50% 20%" /></div>
        <div className="foto"><Foto n="dog-sign" alt="Perro negro frente a la lona de Adiestramiento Montesuma con el número 8845-5565" sizes="(max-width: 960px) 46vw, 29vw" /></div>
        <p className="sello"><strong>24/7</strong> <span>Supervisión<br />Garantizada</span></p>
      </div>
    </section>
  )
}
