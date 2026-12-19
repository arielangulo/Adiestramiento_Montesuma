import { Link } from 'react-router-dom'
import Cifra from '../components/Cifra'
import Foto from '../components/Foto'
import Titulo from '../components/Titulo'
import './Portada.css'

const cifras = [
  ['+30', 'Años de Experiencia'],
  ['3', 'Especialidades'],
  ['100%', 'Compromiso'],
]

export default function Portada() {
  return (
    <>
      <section className="portada">
        <div className="portada-foto">
          <Foto n="dog-hero" movil="dog-hero-movil" alt="Pastor alemán de perfil, firme y atento, en el campo de entrenamiento" pos="50% 6%" posMovil="42% 0" prioridad />
        </div>
        <Titulo as="h1" carga lineas={['ADIESTRAMIENTO', 'MONTESUMA']} e={[11.72, 8.7]} em={[6.3, 5.53]} wm={[62, 75]} />
        <div className="portada-pie">
          <p className="portada-sub">Rastreo · Protección · Obediencia</p>
          <p className="portada-desc">
            Transformamos perros en compañeros extraordinarios. Metodología profesional. Resultados reales. Desde Costa Rica para el mundo.
          </p>
          <div className="portada-ctas">
            <Link className="btn" to="/#servicios">Ver Servicios</Link>
            <Link className="btn btn-linea" to="/#contacto">Contáctenos</Link>
          </div>
        </div>
      </section>
      <div className="cifras tramo crema">
        <span className="rastro rastro-L rastro-entra" aria-hidden="true"><i className="rastro-cruza" /><i className="rastro-baja" /></span>
        {cifras.map(([n, t]) => <p key={t}><Cifra valor={n} /> <span>{t}</span></p>)}
      </div>
    </>
  )
}
