import { useNavigate, Link } from 'react-router-dom'
import { FaWhatsapp, FaFacebook } from 'react-icons/fa'
import { MdArrowForward } from 'react-icons/md'
import { FACEBOOK, WHATSAPP } from '../data/contacto'
import fotos from '../data/fotos.json'
import Footer from './Footer'
import Foto from './Foto'
import Hero from './Hero'
import Rastro from './Rastro'
import { irConFoto } from './transicion'
import './ServicePageLayout.css'

function FotoEntera({ foto, sizes, children }) {
  const { w, h } = fotos[foto.n]
  return <div className="foto foto-entera descubre" style={{ '--p': w / h }}><Foto {...foto} sizes={sizes} />{children}</div>
}

export default function ServicePageLayout({ service, media }) {
  const navigate = useNavigate()
  return (
    <div className={`sv sv-${service.forma}`}>
      <Hero servicio titulo={service.titulo} media={media} texto={service.tagline} />

      <div className="sv-barra crema tramo">
        <span className="rastro rastro-L rastro-entra" aria-hidden="true"><i className="rastro-cruza" /><i className="rastro-baja" /></span>
        <p className="etiqueta">{service.label}</p>
        <div className="acciones">
          <a className="btn btn-wa" href={WHATSAPP.consulta} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> Consultar ahora</a>
          <a className="btn btn-linea" href="#mas-info">Ver más info</a>
        </div>
      </div>

      <section className="sv-intro tramo" id="mas-info">
        <Rastro />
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

      <section className="sv-modalidades crema tramo">
        <Rastro lado="R" gira />
        <div className="sv-cabeza">
          <h2 className="titulo">{service.modalitiesTitle}</h2>
          <p className="etiqueta">{service.modalitiesLabel}</p>
        </div>
        <div className="sv-lista">
          {service.modalities.map((m) => <div key={m.title}><h3>{m.title}</h3><p>{m.desc}</p></div>)}
        </div>
      </section>

      <section className="sv-proceso tramo">
        <Rastro gira />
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

      <section className="sv-cierre">
        <div className="sv-cierre-texto tramo">
          <Rastro />
          <h2 className="titulo">{service.ctaTitle}</h2>
          <p className="grande">{service.ctaSub}</p>
        </div>
        <div className="sv-cierre-fin tramo">
          <span className="rastro rastro-L rastro-fin" aria-hidden="true"><i className="rastro-baja" /><i className="rastro-cruza" /></span>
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
            <Link to={o.href} key={o.href} className="con-foto" onClick={(ev) => { irConFoto(ev, navigate, o.href, ev.currentTarget.querySelector('.foto')) }}>
              <div className="foto"><Foto {...o.img} alt="" sizes="(max-width: 960px) 100vw, 50vw" /></div>
              <h3>{o.title}</h3>
              <span className="sv-ver">Ver servicio <MdArrowForward aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
