export const SITIO = 'https://adiestramientomontesuma.com'
const NEGOCIO_ID = `${SITIO}/#negocio`

export const SEO = {
  '/': {
    title: 'Adiestramiento Montesuma | Adiestramiento canino en Costa Rica',
    description:
      'Más de 30 años de experiencia en adiestramiento canino en Cartago, Costa Rica: rastreo, protección, obediencia y hotelería canina. Tel. 8845-5565.',
  },
  '/rastreo': {
    title: 'Rastreo canino en Costa Rica | Adiestramiento Montesuma',
    description:
      'Entrenamiento de rastreo canino bajo estándares IGP: zacate, tierra, búsqueda y rescate, y competición. En Cartago, Costa Rica. Tel. 8845-5565.',
    nombre: 'Rastreo canino',
  },
  '/proteccion': {
    title: 'Perros de protección en Costa Rica | Adiestramiento Montesuma',
    description:
      'Formación de perros de protección con control absoluto: protección personal, guardia perimetral y mordida IGP. Cartago, Costa Rica. Tel. 8845-5565.',
    nombre: 'Perro de protección',
  },
  '/obediencia': {
    title: 'Obediencia canina en Costa Rica | Adiestramiento Montesuma',
    description:
      'Obediencia canina para cualquier raza y edad: básica, para convivencia, avanzada y deportiva IGP. En Cartago, Costa Rica. Tel. 8845-5565.',
    nombre: 'Obediencia canina',
  },
}

export const NO_ENCONTRADA = {
  title: '404 | Adiestramiento Montesuma',
  description: SEO['/'].description,
}

export const canonica = (ruta) => SITIO + ruta

// Solo datos que ya están publicados en el sitio
const negocio = {
  '@type': 'LocalBusiness',
  '@id': NEGOCIO_ID,
  name: 'Adiestramiento Montesuma',
  url: `${SITIO}/`,
  telephone: '+506 8845-5565',
  image: `${SITIO}/og-image.jpg`,
  logo: `${SITIO}/web-app-manifest-512x512.png`,
  address: { '@type': 'PostalAddress', addressLocality: 'Cartago', addressCountry: 'CR' },
  geo: { '@type': 'GeoCoordinates', latitude: 9.9027582, longitude: -83.9367485 },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '07:00',
    closes: '18:00',
  },
  sameAs: ['https://www.facebook.com/criadero.montesuma/'],
}

export function datosEstructurados(ruta) {
  const { nombre, description } = SEO[ruta]
  const grafo = [negocio]
  if (nombre) {
    grafo.push(
      { '@type': 'Service', name: nombre, description, url: canonica(ruta), provider: { '@id': NEGOCIO_ID } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Adiestramiento Montesuma', item: `${SITIO}/` },
          { '@type': 'ListItem', position: 2, name: nombre, item: canonica(ruta) },
        ],
      },
    )
  }
  return { '@context': 'https://schema.org', '@graph': grafo }
}
