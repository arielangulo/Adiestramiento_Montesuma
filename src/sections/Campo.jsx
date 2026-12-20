import Foto from '../components/Foto'
import Puntos from '../components/Puntos'
import { MAPA, MAPA_INCRUSTADO } from '../data/contacto'
import './Campo.css'

const features = [
  ['Campo en Zacate', 'Amplio campo de zacate natural para ejercicios de rastreo, obediencia libre y trabajo en movimiento sin restricciones de espacio.'],
  ['Obstáculos & Agility', 'Rampas, túneles, vallas, escaleras y conos de tracking. Infraestructura completa para entrenamiento deportivo IGP de alto nivel.'],
  ['Zona de Protección', 'Área delimitada para trabajo de mordida con equipamiento profesional y ayudante capacitado. Seguridad y control en todo momento.'],
  ['Entorno Natural', 'Ubicados en Cartago, rodeados de naturaleza. El ambiente reduce el estrés del animal y favorece la concentración en el trabajo.'],
]

export default function Campo() {
  return (
    <section className="diferida" id="campo" style={{ '--alto': '2022px' }}>
      <div className="panorama">
        <Foto n="campo-panorama" alt="Vista panorámica del campo de entrenamiento en Cartago, con conos, vallas y rampa" sizes="(max-width: 820px) 780px, 100vw" />
        <p data-entra>En nuestro campo se entrena de verdad</p>
      </div>
      <div className="bloque campo">
        <div className="grilla">
          <div className="campo-texto" data-entra>
            <p className="etiqueta">Nuestras Instalaciones</p>
            <h2 className="titulo">Nuestro Campo de Entrenamiento</h2>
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
          </div>
          <div className="campo-mapa" data-entra style={{ '--i': 1 }}>
            <iframe src={MAPA_INCRUSTADO} title="Ubicación Adiestramiento Montesuma" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <p>Cartago, Costa Rica <a className="enlace" href={MAPA} target="_blank" rel="noreferrer">Ver en Google Maps</a></p>
          </div>
        </div>
        <Puntos lista={features} />
      </div>
    </section>
  )
}
