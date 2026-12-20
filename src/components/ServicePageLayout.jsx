import { Link } from 'react-router-dom'
import { FaWhatsapp, FaFacebook } from 'react-icons/fa'
import { MdArrowForward } from 'react-icons/md'
import { FACEBOOK, WHATSAPP } from '../data/contacto'
import fotos from '../data/fotos.json'
import Footer from './Footer'
import Foto from './Foto'
import Hero from './Hero'
import { Separador, Silueta } from './Marca'
import './ServicePageLayout.css'

function FotoEntera({ foto, sizes, children }) {
  const { w, h } = fotos[foto.n]
  return <div className="foto foto-entera" style={{ '--p': w / h }}><Foto {...foto} sizes={sizes} />{children}</div>
}

// `foto`: la foto o el póster del hero, para que el alto siga su proporción
export default function ServicePageLayout({ service, media, foto }) {
  const [arriba, abajo] = service.titulo.lineas
  // "Servicio de … · Adiestramiento Montesuma": si no cabe en una línea, corta en el punto y no lo deja colgando
  const [servicio, marca] = service.label.split(' · ')
  const rotulo = <><span>{servicio}</span><span className="hero-punto"> · </span><span>{marca}</span></>
  return (
    <div className={`sv sv-${service.forma}`}>
      <Hero titulo={<>{arriba} <span>{abajo}</span></>} rotulo={rotulo} texto={service.tagline} media={media} proporcion={fotos[foto].h / fotos[foto].w}>
        <a className="btn" href={WHATSAPP.consulta} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> Consultar ahora</a>
        <a className="btn btn-linea" href="#mas-info">Ver más info</a>
      </Hero>

      <section className="bloque sv-intro" id="mas-info">
        <h2 className="titulo">{service.introTitle}</h2>
        <div className="sv-intro-foto">
          <FotoEntera foto={service.introImg} sizes="(max-width: 960px) 92vw, 46vw" />
          <p className="sv-sello"><strong>{service.introBadge.big}</strong> <span>{service.introBadge.small}</span></p>
        </div>
        <div className="sv-intro-texto">
          <p className="etiqueta">{service.introLabel}</p>
          {service.introParas.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="bloque negro sv-modalidades">
        <div className="sv-cabeza">
          <h2 className="titulo">{service.modalitiesTitle}</h2>
          <p className="etiqueta">{service.modalitiesLabel}</p>
        </div>
        <div className="sv-lista">
          {service.modalities.map((m) => <div key={m.title}><h3>{m.title}</h3><p>{m.desc}</p></div>)}
        </div>
      </section>

      <section className="bloque sv-proceso">
        <div className="sv-proceso-lado">
          <h2 className="titulo">{service.process.title}</h2>
          <p className="etiqueta">{service.process.label}</p>
          <FotoEntera foto={service.process.foto} sizes="(max-width: 960px) 92vw, 42vw" />
        </div>
        <ol>
          {service.process.steps.map((s, i) => (
            <li key={s.title}>
              <span className="sv-num">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{s.title}</h3><p>{s.desc}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bloque negro sv-cierre">
        <Silueta />
        <div className="sv-cierre-texto">
          <h2 className="titulo">{service.ctaTitle}</h2>
          <p className="lema">{service.ctaSub}</p>
        </div>
        <div className="sv-cierre-fin">
          <div className="acciones">
            <a className="btn" href={WHATSAPP.informacion} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp · 8845-5565</a>
            <a className="btn btn-linea" href={FACEBOOK} target="_blank" rel="noreferrer"><FaFacebook aria-hidden="true" /> Facebook</a>
          </div>
        </div>
      </section>

      <section className="bloque sv-otros">
        <h2>También ofrecemos</h2>
        <div>
          {service.others.map((o) => (
            <Link to={o.href} key={o.href}>
              <div className="foto">
                <Foto {...o.img} alt="" sizes="(max-width: 960px) 100vw, 50vw" />
                <Separador />
                <h3>{o.title}</h3>
              </div>
              <span className="sv-ver">Ver servicio <MdArrowForward aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
