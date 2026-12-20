import { FaWhatsapp, FaFacebook } from 'react-icons/fa'
import { FACEBOOK, MAPA, TELEFONO, TEL_HREF, WHATSAPP } from '../data/contacto'
import { Silueta } from '../components/Marca'
import './Contacto.css'

export default function Contacto() {
  return (
    <section className="bloque negro contacto diferida" style={{ '--alto': '1022px' }} id="contacto">
      <Silueta />
      <div className="contacto-cabeza" data-entra>
        <div>
          <p className="etiqueta">Contáctenos</p>
          <h2 className="titulo">Empiece su Entrenamiento</h2>
          <p className="lema">Háblenos de su perro. Evaluamos su caso y le decimos exactamente qué puede lograr.</p>
        </div>
        <div className="contacto-tel">
          <p className="etiqueta">WhatsApp / Teléfono</p>
          <a className="titulo" href={TEL_HREF}>{TELEFONO}</a>
          <div className="acciones">
            <a className="btn" href={WHATSAPP.contacto} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> Escribir por WhatsApp</a>
            <a className="btn btn-linea" href={FACEBOOK} target="_blank" rel="noreferrer"><FaFacebook aria-hidden="true" /> Visitar en Facebook</a>
          </div>
          <p className="tenue">También podés llamar directamente al mismo número</p>
        </div>
      </div>

      <div className="contacto-datos" data-entra>
        <div className="contacto-listo">
          <h3>¿Listo para empezar?</h3>
          <p>Respondemos rápido. Sin compromiso.</p>
          <p className="tenue">Contanos sobre tu perro, su edad, raza y qué buscás lograr. Nuestro equipo te asesora y coordina una sesión inicial.</p>
        </div>
        <div className="contacto-lista">
          <div>
            <p className="etiqueta">Horario de Atención</p>
            <p>Lunes – Sábado</p>
            <p>7:00 AM – 6:00 PM</p>
          </div>
          <div>
            <p className="etiqueta">Ubicación</p>
            <p>Cartago, Costa Rica</p>
            <p>Consultar indicaciones exactas</p>
            <a className="enlace" href={MAPA} target="_blank" rel="noreferrer">Ver en Google Maps</a>
          </div>
          <div>
            <p className="etiqueta">Servicios</p>
            <p>Rastreo · Protección · Obediencia</p>
            <p>Hotelería Canina disponible</p>
          </div>
        </div>
      </div>
    </section>
  )
}
