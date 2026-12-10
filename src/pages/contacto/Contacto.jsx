import { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaInstagram, FaPhone } from 'react-icons/fa';
import Boton from '../../components/boton/Boton.jsx';
import Seo from '../../seo/Seo.jsx';
import JsonLd from '../../seo/JsonLd.jsx';
import { breadcrumbSchema } from '../../seo/schemas.js';
import { pages, site, SITE_URL } from '../../seo/siteConfig.js';
import { useIdioma } from '../../i18n/idioma.js';
import './Contacto.css';

/**
 * Estructura de los canales. El título y la nota de cada uno salen de
 * `contacto.canales[clave]` en src/i18n/*.js; el dato que se muestra
 * (teléfono, email, usuario) es el mismo en los dos idiomas.
 */
const canales = [
  {
    clave: 'whatsapp',
    icono: FaWhatsapp,
    detalle: site.phoneDisplay,
    href: `https://wa.me/${site.whatsapp}`,
    externo: true,
    destacado: true,
  },
  {
    clave: 'email',
    icono: FaEnvelope,
    detalle: site.email,
    href: `mailto:${site.email}`,
  },
  {
    clave: 'telefono',
    icono: FaPhone,
    detalle: site.phoneDisplay,
    href: `tel:${site.phone}`,
  },
  {
    clave: 'instagram',
    icono: FaInstagram,
    detalle: '@shinkastudio_',
    href: site.instagram,
    externo: true,
  },
];

export default function Contacto() {
  const { t } = useIdioma();
  const copy = t.contacto;
  const formulario = copy.formulario;

  /*
    El tipo de proyecto se guarda como ÍNDICE y no como texto: si la persona
    cambia de idioma con el formulario a medio llenar, la opción elegida
    sigue siendo la misma y se traduce con el resto.
  */
  const [form, setForm] = useState({ nombre: '', email: '', tipo: 0, mensaje: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previo) => ({ ...previo, [name]: name === 'tipo' ? Number(value) : value }));
  };

  // Sin backend: armamos el mensaje y abrimos WhatsApp con todo pre-cargado.
  const handleSubmit = (event) => {
    event.preventDefault();

    const texto = [
      formulario.mensaje.saludo(form.nombre.trim()),
      formulario.mensaje.tipo(formulario.tipos[form.tipo]),
      form.email.trim() ? formulario.mensaje.email(form.email.trim()) : null,
      '',
      form.mensaje.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: t.seo.contacto.title,
    url: `${SITE_URL}/contacto`,
    description: t.seo.contacto.description,
    inLanguage: t.lang,
    mainEntity: { '@id': `${SITE_URL}/#organizacion` },
  };

  return (
    <>
      <Seo
        title={t.seo.contacto.title}
        description={t.seo.contacto.description}
        path={pages.contacto.path}
      />
      <JsonLd
        data={breadcrumbSchema([{ name: t.nav.contacto, path: '/contacto' }], t.nav.inicio)}
      />
      <JsonLd data={contactPageSchema} />

      {/* ============ ENCABEZADO ============ */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">{copy.hero.eyebrow}</span>
          <h1>{copy.hero.titulo}</h1>
          <p className="page-hero__lead">{copy.hero.lead}</p>
        </div>
      </section>

      {/* ============ CANALES + FORMULARIO ============ */}
      <section className="section">
        <div className="container contacto">
          <div className="contacto__canales">
            <div className="section-head section-head--left">
              <span className="eyebrow">{copy.canales.eyebrow}</span>
              <h2>{copy.canales.titulo}</h2>
            </div>

            <ul className="canales">
              {canales.map(({ clave, icono: Icono, detalle, href, externo, destacado }) => (
                <li key={clave}>
                  <a
                    className={`canal ${destacado ? 'canal--destacado' : ''}`}
                    href={href}
                    {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="canal__icon"><Icono aria-hidden="true" /></span>
                    <span className="canal__body">
                      <span className="canal__titulo">{copy.canales[clave].titulo}</span>
                      <span className="canal__detalle">{detalle}</span>
                      <span className="canal__nota">{copy.canales[clave].nota}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contacto__form-wrap">
            <h2 className="contacto__form-title">{formulario.titulo}</h2>
            <p className="contacto__form-text">{formulario.texto}</p>

            <form className="form" onSubmit={handleSubmit}>
              <div className="form__group">
                <label htmlFor="nombre">{formulario.labelNombre}</label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder={formulario.placeholderNombre}
                  value={form.nombre}
                  onChange={handleChange}
                />
              </div>

              <div className="form__group">
                <label htmlFor="email">{formulario.labelEmail}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={formulario.placeholderEmail}
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form__group">
                <label htmlFor="tipo">{formulario.labelTipo}</label>
                <select id="tipo" name="tipo" value={form.tipo} onChange={handleChange}>
                  {formulario.tipos.map((tipo, index) => (
                    <option key={tipo} value={index}>{tipo}</option>
                  ))}
                </select>
              </div>

              <div className="form__group">
                <label htmlFor="mensaje">{formulario.labelMensaje}</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="5"
                  required
                  placeholder={formulario.placeholderMensaje}
                  value={form.mensaje}
                  onChange={handleChange}
                />
              </div>

              <Boton type="submit" variant="primary" size="lg" className="form__submit">
                {formulario.submit}
              </Boton>

              <p className="form__nota">
                {formulario.notaAntes}{' '}
                <a href={`mailto:${site.email}`}>{formulario.notaEnlace(site.email)}</a>
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
