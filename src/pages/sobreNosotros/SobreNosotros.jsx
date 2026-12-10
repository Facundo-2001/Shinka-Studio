import { FaGraduationCap, FaHandshake, FaPenNib, FaFlag } from 'react-icons/fa';
import Boton from '../../components/boton/Boton.jsx';
import Reveal from '../../components/reveal/Reveal.jsx';
import Seo from '../../seo/Seo.jsx';
import JsonLd from '../../seo/JsonLd.jsx';
import { breadcrumbSchema } from '../../seo/schemas.js';
import { pages } from '../../seo/siteConfig.js';
import { useIdioma } from '../../i18n/idioma.js';
import './SobreNosotros.css';

const iconosValores = [FaGraduationCap, FaHandshake, FaPenNib, FaFlag];

export default function SobreNosotros() {
  const { t } = useIdioma();
  const copy = t.nosotros;

  return (
    <>
      <Seo
        title={t.seo.nosotros.title}
        description={t.seo.nosotros.description}
        path={pages.sobreNosotros.path}
      />
      <JsonLd
        data={breadcrumbSchema(
          [{ name: copy.hero.eyebrow, path: '/sobre-nosotros' }],
          t.nav.inicio,
        )}
      />

      {/* ============ ENCABEZADO ============ */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <span className="eyebrow">{copy.hero.eyebrow}</span>
          <h1>{copy.hero.titulo}</h1>
          <p className="page-hero__lead">{copy.hero.lead}</p>
        </div>
      </section>

      {/* ============ RELATO ============ */}
      <section className="section">
        <div className="container nosotros">
          <div className="nosotros__texto">
            <span className="eyebrow">{copy.relato.eyebrow}</span>
            <h2>{copy.relato.titulo}</h2>

            <p>
              <strong>{copy.relato.p1Marca}</strong>
              {copy.relato.p1}
            </p>

            <p>
              {copy.relato.p2Antes}
              <span className="destacado">{copy.relato.p2Destacado}</span>
              {copy.relato.p2Despues}
            </p>

            <p>{copy.relato.p3}</p>

            <div className="nosotros__acciones">
              <Boton to="/servicios" variant="primary">{copy.relato.botonServicios}</Boton>
              <Boton to="/contacto" variant="outline">{copy.relato.botonContacto}</Boton>
            </div>
          </div>

          <Reveal className="nosotros__media">
            <img
              src="/images/home2.jpg"
              alt={copy.relato.imagenAlt}
              loading="lazy"
              decoding="async"
              width="800"
              height="900"
            />
          </Reveal>
        </div>
      </section>

      {/* ============ DATOS ============ */}
      <section className="section section--dark">
        <div className="container datos">
          {copy.datos.map(({ valor, etiqueta }, index) => (
            <Reveal className="dato" key={etiqueta} delay={index * 80}>
              <span className="dato__valor">{valor}</span>
              <span className="dato__etiqueta">{etiqueta}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ VALORES ============ */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{copy.valores.eyebrow}</span>
            <h2>{copy.valores.titulo}</h2>
            <p className="section-lead">{copy.valores.lead}</p>
          </div>

          <div className="valores">
            {copy.valores.items.map(({ titulo, texto }, index) => {
              const Icono = iconosValores[index];
              return (
                <Reveal className="valor card" key={titulo} delay={index * 90}>
                  <span className="valor__icon"><Icono aria-hidden="true" /></span>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                </Reveal>
              );
            })}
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
          </div>
        </div>
      </section>
    </>
  );
}
