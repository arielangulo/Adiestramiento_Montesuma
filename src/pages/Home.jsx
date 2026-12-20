import Portada from '../sections/Portada'
import Servicios from '../sections/Servicios'
import Resultados from '../sections/Resultados'
import Hoteleria from '../sections/Hoteleria'
import Equipo from '../sections/Equipo'
import Campo from '../sections/Campo'
import Contacto from '../sections/Contacto'
import Footer from '../components/Footer'
import Tira from '../components/Tira'

export default function Home() {
  return (
    <>
      <Portada />
      <Servicios />
      <Tira />
      <Resultados />
      <Hoteleria />
      <Equipo />
      <Campo />
      <Contacto />
      <Footer />
    </>
  )
}
