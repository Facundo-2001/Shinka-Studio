import { FaRocket, FaStore, FaCogs, FaPenNib, FaMobileAlt, FaGem } from 'react-icons/fa';
import Boton from '../../components/boton/Boton.jsx';
import Carrusel from '../../components/carrusel/Carrusel.jsx';
import BannerHero from '../../components/banner/BannerHero.jsx';
import Puntuacion from '../../components/puntuacion/Puntuacion.jsx';
import Reveal from '../../components/reveal/Reveal.jsx';
import Seo from '../../seo/Seo.jsx';
import JsonLd from '../../seo/JsonLd.jsx';
import { organizationSchema, websiteSchema, faqSchema } from '../../seo/schemas.js';
import { pages, site } from '../../seo/siteConfig.js';
import { useIdioma } from '../../i18n/idioma.js';
import './Home.css';

/* =========================================================
   Inicio.

   Lo que está acá es la ESTRUCTURA (qué imagen, qué icono, qué enlace);
   los textos y los `alt` viven en src/i18n/es.js y src/i18n/en.js y se
   combinan por posición o por id. Así agregar un cliente o un servicio es
   un cambio en un solo lugar de cada lado y nunca queda media traducción.
========================================================= */

/*
  Banner del hero. Arranca con una captura de un sitio real: es lo que se
  ve al entrar y lo que mejor explica a qué se dedica el estudio.

  Son todas apaisadas (16/9). El hero es bastante más ancho que alto, así
  que el recorte se come arriba y abajo: por eso en las capturas el `foco`
  va arriba, donde están la barra de navegación y el titular, que es lo
  único que se reconoce de un sitio de un vistazo. En la foto va al centro,
  donde está el motivo.
*/
const imagenesBanner = [
  { src: '/images/hero-hamouis.jpg', foco: 'top center' },
  { src: '/images/home1.jpg', foco: 'center' },
  { src: '/images/hero-serviciotecnicopdc.jpg', foco: 'top center' },
  { src: '/images/hero-reynitas.jpg', foco: 'top center' },
];

const iconosServicios = [FaRocket, FaStore, FaCogs];
const imagenesServicios = [
  '/images/landingpage.jpg',
  '/images/ecommerce.png',
  '/images/sistemascompletos.png',
];

const iconosDiferenciales = [FaPenNib, FaMobileAlt, FaGem];

const pasos = ['01', '02', '03', '04'];

const clientes = [
  {
    id: 'pdc',
    nombre: 'Servicio Técnico PDC',
    url: 'https://serviciotecnicopdc.vercel.app',
    puntuacion: 5,
    imagenes: [
      '/images/serviciotecnicopdc1.jpg',
      '/images/serviciotecnicopdc2.jpg',
      '/images/serviciotecnicopdc3.jpg',
      '/images/serviciotecnicopdc4.jpg',
      '/images/serviciotecnicopdc5.jpg',
      '/images/serviciotecnicopdc6.jpg',
      '/images/serviciotecnicopdc7.jpg',
    ],
  },
  {
    id: 'reynitas',
    nombre: 'Reynitas',
    url: 'https://reynitas.vercel.app',
    puntuacion: 5,
    imagenes: [
      '/images/reynitas1.jpg',
      '/images/reynitas2.jpg',
      '/images/reynitas3.jpg',
      '/images/reynitas4.jpg',
      '/images/reynitas5.jpg',
    ],
  },
  {
    id: 'adriana',
    nombre: 'Adriana De Torres',
    url: 'https://adrianadetorres.vercel.app',
    puntuacion: 5,
    imagenes: [
      '/images/adrianadetorres1.jpg',
      '/images/adrianadetorres2.jpg',
      '/images/adrianadetorres3.jpg',
      '/images/adrianadetorres4.jpg',
    ],
  },
  {
    id: 'kontra',
    nombre: 'Kontra Korriente',
    url: 'https://kontra-korriente.vercel.app',
    puntuacion: 5,
    imagenes: [
      '/images/kontrakorriente.jpg',
      '/images/kontrakorriente2.jpg',
      '/images/kontrakorriente3.jpg',
    ],
  },
  {
    id: 'lucia',
    nombre: 'Lucía Sánchez',
    url: 'https://lucia-sanchez.vercel.app',
    puntuacion: 4,
    imagenes: [
      '/images/luciasanchez1.jpg',
      '/images/luciasanchez2.jpg',
      '/images/luciasanchez3.jpg',
    ],
  },
];

export default function Home() {
  const { t } = useIdioma();
  const inicio = t.home;

  // Los alt viven en el diccionario; acá se juntan con la estructura.
  const imagenesHero = imagenesBanner.map((imagen, index) => ({
    ...imagen,
    alt: inicio.hero.alts[index],
  }));

  return (
    <>
      <Seo title={t.seo.home.title} description={t.seo.home.description} path={pages.home.path} />
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema(inicio.faq.preguntas)} />

      {/* ============ HERO ============ */}
      <section className="hero">
        {/*
          El banner va como capa de fondo, fuera de la grilla: ocupa la
          mitad derecha a sangre y el texto se dibuja por delante.
        */}
        <div className="hero__banner">
          <BannerHero imagenes={imagenesHero} label={inicio.hero.bannerLabel} />

          {/*
            Va acá adentro y no suelto en el hero por el apilado: los
            controles del banner se dibujan por encima de este velo, y eso
            sólo se puede si comparten el mismo contexto.
          */}
          <span className="hero__velo" aria-hidden="true" />
        </div>

        <div className="hero__inner container">
          <div className="hero__content">
            <p className="hero__eyebrow">{inicio.hero.eyebrow}</p>
            <h1 className="hero__title">
              {inicio.hero.tituloAntes}
              <span>{inicio.hero.tituloDestacado}</span>
              {inicio.hero.tituloDespues}
            </h1>
            <p className="hero__lead">{inicio.hero.lead}</p>

            <div className="hero__actions">
              <Boton to="/contacto" variant="accent" size="lg">
                {inicio.hero.ctaPrimario}
              </Boton>
              <Boton to="/servicios" variant="ghost" size="lg">
                {inicio.hero.ctaSecundario}
              </Boton>
            </div>

            <ul className="hero__trust">
              {inicio.hero.confianza.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ DIFERENCIALES ============ */}
      <section className="section strip">
        <div className="container strip__grid">
          {inicio.diferenciales.map(({ titulo, texto }, index) => {
            const Icono = iconosDiferenciales[index];
            return (
              <Reveal className="strip__item" key={titulo} delay={index * 90}>
                <span className="strip__icon"><Icono aria-hidden="true" /></span>
                <div>
                  <h2 className="strip__title">{titulo}</h2>
                  <p>{texto}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============ SERVICIOS ============ */}
      <section className="section section--alt" id="servicios">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{inicio.servicios.eyebrow}</span>
            <h2>{inicio.servicios.titulo}</h2>
            <p className="section-lead">{inicio.servicios.lead}</p>
          </div>

          <div className="servicios-home">
            {inicio.servicios.items.map(({ titulo, texto, alt }, index) => {
              const Icono = iconosServicios[index];
              return (
                <Reveal as="article" className="servicio-home card" key={titulo} delay={index * 110}>
                  <div className="servicio-home__media">
                    <img
                      src={imagenesServicios[index]}
                      alt={alt}
                      loading="lazy"
                      decoding="async"
                      width="600"
                      height="400"
                    />
                    <span className="servicio-home__icon"><Icono aria-hidden="true" /></span>
                  </div>
                  <div className="servicio-home__body">
                    <h3>{titulo}</h3>
                    <p>{texto}</p>
                    <Boton to="/servicios" variant="outline" size="sm" className="servicio-home__link">
                      {inicio.servicios.cta}
                    </Boton>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ PROCESO ============ */}
      <section className="section section--dark proceso">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{inicio.proceso.eyebrow}</span>
            <h2>{inicio.proceso.titulo}</h2>
            <p className="section-lead">{inicio.proceso.lead}</p>
          </div>

          <ol className="proceso__grid">
            {inicio.proceso.pasos.map(({ titulo, texto }, index) => (
              <Reveal as="li" className="proceso__item" key={pasos[index]} delay={index * 90}>
                <span className="proceso__num">{pasos[index]}</span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ PORTFOLIO ============ */}
      <section className="section" id="proyectos">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{inicio.portfolio.eyebrow}</span>
            <h2>{inicio.portfolio.titulo}</h2>
            <p className="section-lead">{inicio.portfolio.lead}</p>
          </div>

          <div className="clientes">
            {clientes.map(({ id, nombre, puntuacion, imagenes, url }, index) => {
              const textos = inicio.portfolio.clientes[id];

              return (
                <Reveal as="article" className="cliente" key={id} delay={index * 110}>
                  <Carrusel
                    images={imagenes.map((src, i) => ({ src, alt: textos.alts[i] }))}
                    label={inicio.portfolio.proyectoLabel(nombre)}
                    interval={5000 + index * 600}
                  />
                  <div className="cliente__overlay">
                    <h3>{nombre}</h3>
                    <p>{textos.rubro}</p>
                    <div className="cliente__meta">
                      <Puntuacion puntuacion={puntuacion} />
                      {url && (
                        <a
                          className="cliente__link"
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={inicio.portfolio.verSitioAria(nombre)}
                        >
                          {inicio.portfolio.verSitio} <span aria-hidden="true">&#8599;</span>
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ PREGUNTAS FRECUENTES ============ */}
      <section className="section section--alt" id="faq">
        <div className="container faq">
          <div className="section-head section-head--left">
            <span className="eyebrow">{inicio.faq.eyebrow}</span>
            <h2>{inicio.faq.titulo}</h2>
            <p className="section-lead">{inicio.faq.lead}</p>
          </div>

          <div className="faq__list">
            {inicio.faq.preguntas.map(({ question, answer }) => (
              <details className="faq__item" key={question}>
                <summary>
                  <h3>{question}</h3>
                  <span className="faq__chevron" aria-hidden="true" />
                </summary>
                <p className="faq__answer">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA FINAL ============ */}
      <section className="cta-final">
        <div className="container cta-final__inner">
          <div className="cta-final__text">
            <h2>{inicio.ctaFinal.titulo}</h2>
            <p>{inicio.ctaFinal.texto}</p>
          </div>
          <div className="cta-final__actions">
            <Boton to="/contacto" variant="accent" size="lg">
              {inicio.ctaFinal.boton}
            </Boton>
            <Boton
              href={`https://wa.me/${site.whatsapp}`}
              variant="ghost"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {inicio.ctaFinal.whatsapp}
            </Boton>
          </div>
        </div>
      </section>
    </>
  );
}
