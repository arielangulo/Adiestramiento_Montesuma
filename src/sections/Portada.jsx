import Cifra from '../components/Cifra'
import Foto from '../components/Foto'
import Hero from '../components/Hero'
import './Portada.css'

const cifras = [
  ['+30', 'Años de Experiencia'],
  ['3', 'Especialidades'],
  ['100%', 'Compromiso'],
]

export default function Portada() {
  return (
    <>
      <Hero
        titulo={{ lineas: ['ADIESTRAMIENTO', 'MONTESUMA'], e: [11.72, 8.7], em: [6.3, 5.53], wm: [62, 75], parte: 0.58 }}
        media={<Foto n="dog-hero" movil="dog-hero-movil" alt="Pastor alemán de perfil, firme y atento, en el campo de entrenamiento" pos="50% 6%" posMovil="42% 0" prioridad />}
        texto="Transformamos perros en compañeros extraordinarios. Metodología profesional. Resultados reales. Desde Costa Rica para el mundo."
      />
      <div className="cifras tramo crema">
        <span className="rastro rastro-L rastro-entra" aria-hidden="true"><i className="rastro-cruza" /><i className="rastro-baja" /></span>
        {cifras.map(([n, t]) => <p key={t}><Cifra valor={n} /> <span>{t}</span></p>)}
      </div>
    </>
  )
}
