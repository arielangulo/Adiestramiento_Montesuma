import { Link } from 'react-router-dom'
import Foto from '../components/Foto'
import Hero from '../components/Hero'
import { ArcosSuelo } from '../components/Marca'
import './Portada.css'

const cifras = [
  ['+30', 'Años de Experiencia'],
  ['3', 'Especialidades'],
  ['100%', 'Compromiso'],
]

export default function Portada() {
  return (
    <Hero
      titulo={<>Adiestramiento <span>Montesuma</span></>}
      rotulo="Rastreo · Protección · Obediencia"
      texto="Transformamos perros en compañeros extraordinarios. Metodología profesional. Resultados reales. Desde Costa Rica para el mundo."
      media={
        <>
          <Foto n="dog-hero" alt="Pastor alemán de perfil, firme y atento, en el campo de entrenamiento" sizes="(max-width: 820px) 490px, max(100vw, 150vh)" prioridad />
          <ArcosSuelo />
        </>
      }
      cierre={
        <div className="cifras">
          {cifras.map(([n, t]) => <p key={t}><strong>{n}</strong> <span>{t}</span></p>)}
        </div>
      }
      className="hero-inicio"
    >
      <Link className="btn" to="/#servicios">Ver Servicios</Link>
      <Link className="btn btn-linea" to="/#contacto">Contáctenos</Link>
    </Hero>
  )
}
