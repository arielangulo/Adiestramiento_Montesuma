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
  { n: 'pastor-retrato', alt: 'Pastor alemán echado sobre el zacate, de frente', p: 1368 / 912 },
  { n: 'dog-cat', alt: 'Perro sentado con un aporte en la boca junto a un gato', p: 1087 / 1280 },
  { n: 'dog-sign', alt: 'Perro negro frente a la lona de Adiestramiento Montesuma con el número 8845-5565', p: 1280 / 997 },
]

export default function Hoteleria() {
  return (
    <section className="hotel tramo" id="hoteleria">
      <Rastro lado="R" />
      <div className="hotel-portada">
        <Foto n="dog-resting" alt="Pastor alemán echado sobre el zacate, atento" sizes="(max-width: 960px) 100vw, 85vw" />
        <p className="hotel-sello"><strong>24/7</strong> <span>Supervisión<br />Garantizada</span></p>
      </div>
      <div className="hotel-intro">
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
      <div className="hotel-cuerpo">
        <div className="hotel-fotos">
          {fotos.map(({ p, ...f }) => (
            <div className="foto foto-entera descubre" style={{ '--p': p }} key={f.n}><Foto {...f} sizes="(max-width: 960px) 92vw, 46vw" /></div>
          ))}
        </div>
        <div className="hotel-lista">
          {features.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          <div className="acciones">
            <Link className="btn" to="/#contacto">Reservar estadía</Link>
            <a className="btn btn-linea" href={WHATSAPP.directo} target="_blank" rel="noreferrer">Consultar disponibilidad</a>
          </div>
        </div>
      </div>
    </section>
  )
}
