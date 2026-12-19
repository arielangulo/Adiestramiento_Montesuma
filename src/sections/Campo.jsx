import { MdLocationOn, MdNorthEast } from 'react-icons/md'
import Foto from '../components/Foto'
import Rastro from '../components/Rastro'
import Titulo from '../components/Titulo'
import { MAPA } from '../data/contacto'
import './Campo.css'

const features = [
  ['Campo en Zacate', 'Amplio campo de zacate natural para ejercicios de rastreo, obediencia libre y trabajo en movimiento sin restricciones de espacio.'],
  ['Obstáculos & Agility', 'Rampas, túneles, vallas, escaleras y conos de tracking. Infraestructura completa para entrenamiento deportivo IGP de alto nivel.'],
  ['Zona de Protección', 'Área delimitada para trabajo de mordida con equipamiento profesional y ayudante capacitado. Seguridad y control en todo momento.'],
  ['Entorno Natural', 'Ubicados en Cartago, rodeados de naturaleza. El ambiente reduce el estrés del animal y favorece la concentración en el trabajo.'],
]

export default function Campo() {
  return (
    <section id="campo">
      <div className="panorama tramo">
        <Rastro lado="R" />
        <div className="panorama-escena">
          <Foto n="campo-panorama" alt="Vista panorámica del campo de entrenamiento en Cartago, con conos, vallas y rampa" sizes="(max-width: 960px) 1000px, 100vw" />
          <p>EN NUESTRO CAMPO SE ENTRENA DE VERDAD</p>
        </div>
      </div>
      <div className="campo tramo">
        <Rastro lado="R" />
        <Titulo lineas={['NUESTRO CAMPO', 'DE ENTRENAMIENTO']} e={13.47} em={[6.04, 7.06]} wm={62} parte={0.72} />
        <div className="campo-texto">
          <p className="etiqueta">Nuestras Instalaciones</p>
          <p>
            Ubicados en Cartago, contamos con instalaciones diseñadas específicamente
            para el adiestramiento canino profesional. El espacio, el equipamiento y el
            terreno están pensados para trabajar — no para aparentar.
          </p>
          <p>
            Más de 30 años de experiencia respaldan cada decisión de diseño del campo.
            Desde los conos de rastreo hasta la zona de protección, todo tiene un propósito
            técnico. Aquí los perros aprenden a trabajar en condiciones reales.
          </p>
          <div className="campo-lugar">
            <p><MdLocationOn aria-hidden="true" /> Cartago, Costa Rica</p>
            <a className="btn" href={MAPA} target="_blank" rel="noreferrer">Ver en Google Maps <MdNorthEast aria-hidden="true" /></a>
          </div>
        </div>
        <div className="campo-filas">
          {features.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>
  )
}
