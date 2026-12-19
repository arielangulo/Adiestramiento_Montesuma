import { FaWhatsapp } from 'react-icons/fa'
import { MdPhone } from 'react-icons/md'
import { TELEFONO, TEL_HREF, WHATSAPP } from '../data/contacto'
import './BarraMovil.css'

export default function BarraMovil() {
  return (
    <div className="barra">
      <a className="btn btn-wa" href={WHATSAPP.contacto} target="_blank" rel="noreferrer">
        <FaWhatsapp aria-hidden="true" /> Escribir por WhatsApp
      </a>
      <a className="btn" href={TEL_HREF}>
        <MdPhone aria-hidden="true" /> {TELEFONO}
      </a>
    </div>
  )
}
