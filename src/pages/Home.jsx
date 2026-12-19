import './Home.css'
import Portada from '../sections/Portada'
import Servicios from '../sections/Servicios'
import Resultados from '../sections/Resultados'
import Hoteleria from '../sections/Hoteleria'
import Equipo from '../sections/Equipo'
import Campo from '../sections/Campo'
import Contacto from '../sections/Contacto'
import Footer from '../components/Footer'

const enlaces = [
  ['Servicios', '/#servicios'],
  ['Hotelería', '/#hoteleria'],
  ['Nuestro Campo', '/#campo'],
  ['Contacto', '/#contacto'],
]

export default function Home() {
  return (
    <div className="inicio">
      <Portada />
      <Servicios />
      <Resultados />
      <Hoteleria />
      <Equipo />
      <Campo />
      <Contacto />
      <Footer enlaces={enlaces} />
    </div>
  )
}
