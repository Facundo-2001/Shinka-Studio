import { FaCheck } from 'react-icons/fa';
import Boton from '../../components/boton/Boton.jsx';
import Reveal from '../../components/reveal/Reveal.jsx';
import Seo from '../../seo/Seo.jsx';
import JsonLd from '../../seo/JsonLd.jsx';
import { breadcrumbSchema, serviceSchema } from '../../seo/schemas.js';
import { pages, site } from '../../seo/siteConfig.js';
import { useIdioma } from '../../i18n/idioma.js';
import './Servicios.css';

/**
 * El orden y las imágenes viven acá; los textos, en src/i18n/*.js bajo
 * `servicios.items`, con estos mismos ids como clave. Los ids son también
 * los anclas de la URL (/servicios#ecommerce), así que no se traducen.
 */
const orden = [
  { id: 'landing-pages', imagen: '/images/landingexample.jpg' },
  { id: 'ecommerce', imagen: '/images/ecommerceexample.jpg' },
  { id: 'sistemas', imagen: '/images/sistemascompletosexample.jpg' },
];

export default function Servicios() {
  const { t } = useIdioma();
  const copy = t.servicios;

  const servicios = orden.map(({ id, imagen }) => ({ id, imagen, ...copy.items[id] }));

  return (
    <>
      <Seo
        title={t.seo.servicios.title}
        description={t.seo.servicios.description}
        path={pages.servicios.path}
      />
      <JsonLd
        data={breadcrumbSchema([{ name: t.nav.servicios, path: '/servicios' }], t.nav.inicio)}
      />
      {servicios.map((servicio) => (
        <JsonLd
          key={servicio.id}
          data={serviceSchema({
            name: servicio.titulo,
            description: servicio.resumen,
            path: `/servicios#${servicio.id}`,
          })}
        />
      ))}

      {/* ============ ENCABEZADO ============ */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">{copy.hero.eyebrow}</span>
          <h1>{copy.hero.titulo}</h1>
          <p className="page-hero__lead">{copy.hero.lead}</p>
          <div className="page-hero__actions">
            <Boton to="/contacto" variant="accent" size="lg">
              {copy.hero.cta}
            </Boton>
          </div>
        </div>
      </section>

      {/* ============ SERVICIOS EN DETALLE ============ */}
      <section className="section">
        <div className="container servicios-detalle">
          {servicios.map((servicio, index) => (
            <Reveal as="article" className="servicio" id={servicio.id} key={servicio.id}>
              <div className="servicio__media">
                <img
                  src={servicio.imagen}
                  alt={servicio.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  width="800"
                  height="600"
                />
                {servicio.etiqueta && <span className="servicio__tag">{servicio.etiqueta}</span>}
              </div>

              <div className="servicio__body">
                <h2>{servicio.titulo}</h2>
                <p className="servicio__resumen">{servicio.resumen}</p>
                <p className="servicio__texto">{servicio.descripcion}</p>

                <h3 className="servicio__subtitulo">{copy.subtituloIncluye}</h3>
                <ul className="servicio__lista">
                  {servicio.incluye.map((item) => (
                    <li key={item}>
                      <FaCheck aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="servicio__ideal">
                  <strong>{copy.idealPara}</strong> {servicio.ideal}
                </p>

                <Boton to="/contacto" variant="primary">
                  {copy.botonPresupuesto}
                </Boton>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ SERVICIOS COMPLEMENTARIOS ============ */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.extras.eyebrow}</span>
            <h2>{copy.extras.titulo}</h2>
            <p className="section-lead">{copy.extras.lead}</p>
          </div>

          <div className="extras">
            {copy.extras.items.map(({ titulo, texto }, index) => (
              <Reveal className="extra card" key={titulo} delay={index * 80}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="cta-final">
        <div className="container cta-final__inner">
          <div className="cta-final__text">
            <h2>{copy.ctaFinal.titulo}</h2>
            <p>{copy.ctaFinal.texto}</p>
          </div>
          <div className="cta-final__actions">
            <Boton to="/contacto" variant="accent" size="lg">
              {copy.ctaFinal.boton}
            </Boton>
            <Boton
              href={`https://wa.me/${site.whatsapp}`}
              variant="ghost"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.ctaFinal.whatsapp}
            </Boton>
          </div>
        </div>
      </section>
    </>
  );
}
