import Portada from '../sections/Portada'
import Servicios from '../sections/Servicios'
import Resultados from '../sections/Resultados'
import Hoteleria from '../sections/Hoteleria'
import Cita from '../sections/Cita'
import Equipo from '../sections/Equipo'
import Campo from '../sections/Campo'
import Contacto from '../sections/Contacto'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Portada />
      <Servicios />
      <Resultados />
      <Hoteleria />
      <Cita />
      <Equipo />
      <Campo />
      <Contacto />
      <Footer />
    </>
  )
}
