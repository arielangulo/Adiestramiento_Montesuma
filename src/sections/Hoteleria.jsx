import { Link } from 'react-router-dom'
import Foto from '../components/Foto'
import Rastro from '../components/Rastro'
import Titulo from '../components/Titulo'
import { WHATSAPP } from '../data/contacto'
import './Hoteleria.css'

const features = [
  ['Instalaciones Seguras', 'Espacios diseñados para el descanso y la seguridad del perro durante toda su estadía. Sin hacinamiento, sin descuido.'],
  ['Supervisión Permanente', 'Personal capacitado presente todo el tiempo. Su perro no queda solo ni desatendido en ningún momento.'],
  ['Actividad Diaria', 'Rutinas de ejercicio y movimiento diario para que su perro se mantenga activo, sin estrés acumulado por encierro.'],
  ['Reportes al Dueño', 'Le informamos sobre el estado de su perro durante la estadía. Usted sabe cómo está su animal en todo momento.'],
]

const fotos = [
  { n: 'dog-resting', alt: 'Pastor alemán echado sobre el zacate, atento', pos: '50% 22%', posMovil: '60% 50%' },
  { n: 'pastor-retrato', alt: 'Pastor alemán echado sobre el zacate, de frente', pos: '50% 50%', posMovil: '47% 50%' },
  { n: 'dog-cat', alt: 'Perro sentado con un aporte en la boca junto a un gato', pos: '50% 30%' },
  { n: 'dog-sign', alt: 'Perro negro frente a la lona de Adiestramiento Montesuma con el número 8845-5565', pos: '16% 50%', posMovil: '14% 50%' },
]

// La escena queda fija y cada paso de texto trae su foto
export default function Hoteleria() {
  return (
    <section className="hotel tramo" id="hoteleria">
      <Rastro lado="R" />
      <div className="hotel-escena">
        {fotos.map((f, i) => (
          <div className={`foto hotel-foto hotel-foto-${i + 1}`} key={f.n}><Foto {...f} sizes="(max-width: 960px) 150vw, 100vw" /></div>
        ))}
      </div>
      <div className="hotel-pasos">
        <div className="hotel-intro">
          <p className="hotel-sello"><strong>24/7</strong> <span>Supervisión<br />Garantizada</span></p>
          <Titulo lineas={['HOTEL', 'CANINO', 'MONTESUMA']} e={8.7} em={5.53} wm={75} parte={0.58} parteMovil={0.9} />
          <div className="hotel-intro-texto">
            <p className="etiqueta">Servicio de Hotelería Canina</p>
            <p>
              Cuando usted no puede estar, nosotros nos encargamos. Ofrecemos hospedaje
              canino profesional con el mismo nivel de cuidado y exigencia que aplicamos
              en nuestro adiestramiento.
            </p>
            <p className="fuerte">Su perro no es una mascota más. Lo tratamos como lo que es.</p>
          </div>
        </div>
        {features.map(([t, d], i) => (
          <div className={`hotel-paso hotel-paso-${i + 1}`} key={t}><h3>{t}</h3><p>{d}</p></div>
        ))}
        <div className="acciones hotel-acciones">
          <Link className="btn" to="/#contacto">Reservar estadía</Link>
          <a className="btn btn-linea" href={WHATSAPP.directo} target="_blank" rel="noreferrer">Consultar disponibilidad</a>
        </div>
      </div>
    </section>
  )
}
