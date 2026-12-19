import { FaWhatsapp, FaFacebook } from 'react-icons/fa'
import Rastro from '../components/Rastro'
import { FACEBOOK, MAPA, TELEFONO, TEL_HREF, WHATSAPP } from '../data/contacto'
import './Contacto.css'

export default function Contacto() {
  return (
    <section className="contacto" id="contacto">
      <div className="contacto-accion">
        <div className="contacto-arriba tramo">
          <Rastro />
          <p className="etiqueta">Contáctenos</p>
          <h2>EMPIECE SU<br />ENTRENAMIENTO</h2>
          <p className="contacto-sub">Háblenos de su perro. Evaluamos su caso y le decimos exactamente qué puede lograr.</p>
          <p className="etiqueta">WhatsApp / Teléfono</p>
          <a className="contacto-tel" href={TEL_HREF}>{TELEFONO}</a>
        </div>
        <div className="contacto-fin tramo">
          <span className="rastro rastro-fin" aria-hidden="true"><i className="rastro-baja" /><i className="rastro-cruza" /></span>
          <div className="acciones">
            <a className="btn btn-wa" href={WHATSAPP.contacto} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> Escribir por WhatsApp</a>
            <a className="btn btn-linea" href={FACEBOOK} target="_blank" rel="noreferrer"><FaFacebook aria-hidden="true" /> Visitar en Facebook</a>
          </div>
          <p>También podés llamar directamente al mismo número</p>
        </div>
      </div>

      <div className="contacto-datos">
        <div>
          <h3>¿LISTO PARA EMPEZAR?</h3>
          <p className="fuerte">Respondemos rápido. Sin compromiso.</p>
          <p>Contanos sobre tu perro, su edad, raza y qué buscás lograr. Nuestro equipo te asesora y coordina una sesión inicial.</p>
        </div>
        <div>
          <p className="etiqueta">Horario de Atención</p>
          <p className="fuerte">Lunes – Sábado</p>
          <p className="fuerte">7:00 AM – 6:00 PM</p>
        </div>
        <div>
          <p className="etiqueta">Ubicación</p>
          <p className="fuerte">Cartago, Costa Rica</p>
          <p>Consultar indicaciones exactas</p>
          <a href={MAPA} target="_blank" rel="noreferrer">Ver en Google Maps</a>
        </div>
        <div>
          <p className="etiqueta">Servicios</p>
          <p className="fuerte">Rastreo · Protección · Obediencia</p>
          <p>Hotelería Canina disponible</p>
        </div>
      </div>
    </section>
  )
}
