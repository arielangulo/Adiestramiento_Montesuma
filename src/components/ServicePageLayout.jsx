import { Link } from 'react-router-dom'
import { FaWhatsapp, FaFacebook } from 'react-icons/fa'
import { MdArrowForward } from 'react-icons/md'
import { FACEBOOK, WHATSAPP } from '../data/contacto'
import Footer from './Footer'
import Foto from './Foto'
import Hero from './Hero'
import Rastro from './Rastro'
import './ServicePageLayout.css'

const enlaces = [
  ['Rastreo', '/rastreo'],
  ['Protección', '/proteccion'],
  ['Obediencia', '/obediencia'],
]

export default function ServicePageLayout({ service, media }) {
  return (
    <>
      <Hero titulo={service.titleLines} media={media}>
        <p className="etiqueta sv-etiqueta">{service.label}</p>
        <p className="fuerte sv-lema">{service.tagline}</p>
        <div className="hero-ctas">
          <a className="btn btn-wa" href={WHATSAPP.consulta} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> Consultar ahora</a>
          <a className="btn btn-linea" href="#mas-info">Ver más info</a>
        </div>
      </Hero>

      <section className={service.introImg ? 'fila fila-L sv-intro tramo' : 'sv-intro sv-intro-sola tramo'} id="mas-info">
        <Rastro />
        <div className="fila-texto">
          <h2>{service.introTitle}</h2>
          <p className="etiqueta">{service.introLabel}</p>
          {service.introParas.map((p) => <p key={p}>{p}</p>)}
        </div>
        {service.introImg && (
          <div className="foto">
            <Foto {...service.introImg} sizes="(max-width: 960px) 92vw, 50vw" />
            <p className="sello"><strong>{service.introBadge.big}</strong> <span>{service.introBadge.small}</span></p>
          </div>
        )}
      </section>

      <section className="sv-modalidades tramo">
        <Rastro lado="R" gira />
        <h2>{service.modalitiesTitle}</h2>
        <p className="etiqueta">{service.modalitiesLabel}</p>
        <div className="sv-lista">
          {service.modalities.map((m) => <div key={m.title}><h3>{m.title}</h3><p>{m.desc}</p></div>)}
        </div>
      </section>

      <section className="sv-proceso tramo">
        <Rastro gira />
        <div className="sv-proceso-cabeza">
          <h2>{service.process.title}</h2>
          <p className="etiqueta">{service.process.label}</p>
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

      <section className="sv-cierre">
        <div className="sv-cierre-texto tramo">
          <Rastro />
          <h2>{service.ctaTitle}</h2>
          <p>{service.ctaSub}</p>
        </div>
        <div className="sv-cierre-fin tramo">
          <span className="rastro rastro-fin" aria-hidden="true"><i className="rastro-baja" /><i className="rastro-cruza" /></span>
          <div className="acciones">
            <a className="btn btn-wa" href={WHATSAPP.informacion} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp · 8845-5565</a>
            <a className="btn btn-linea" href={FACEBOOK} target="_blank" rel="noreferrer"><FaFacebook aria-hidden="true" /> Facebook</a>
          </div>
        </div>
      </section>

      <section className="sv-otros">
        <h2>También ofrecemos</h2>
        <div>
          {service.others.map((o) => (
            <Link to={o.href} key={o.href} className="foto">
              <Foto {...o.img} alt="" sizes="(max-width: 960px) 100vw, 50vw" />
              <h3>{o.title}</h3>
              <span>Ver servicio <MdArrowForward aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <Footer enlaces={enlaces} />
    </>
  )
}
