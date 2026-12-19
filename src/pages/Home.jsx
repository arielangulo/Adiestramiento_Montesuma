import Portada from '../sections/Portada'
import Servicios from '../sections/Servicios'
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
    <>
      <Portada />
      <Servicios />
      <Hoteleria />
      <Equipo />
      <Campo />
      <Contacto />
      <Footer enlaces={enlaces} />
    </>
  )
}
