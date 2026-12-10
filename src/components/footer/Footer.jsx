import { Link } from 'react-router-dom';
import { FaWhatsapp, FaInstagram, FaEnvelope, FaGithub } from 'react-icons/fa';
import { site } from '../../seo/siteConfig.js';
import { restablecerConsentimiento } from '../../analitica/consentimiento.js';
import { useIdioma } from '../../i18n/idioma.js';
import './Footer.css';

export default function Footer() {
  const { t } = useIdioma();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <img
            src="/logos/logo-compacto.png"
            alt="Shinka Studio"
            width="424"
            height="205"
            className="footer__logo"
            loading="lazy"
          />
          <p className="footer__tagline">{t.footer.tagline}</p>

          <ul className="footer__social" aria-label={t.footer.redesAria}>
            <li>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                aria-label={t.footer.whatsappAria}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                aria-label={t.footer.instagramAria}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} aria-label={t.footer.emailAria}>
                <FaEnvelope aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={site.github}
                aria-label={t.footer.githubAria}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <nav className="footer__col" aria-label={t.footer.enlacesAria}>
          <h2 className="footer__title">{t.footer.tituloNavegacion}</h2>
          <ul className="footer__list">
            <li><Link to="/">{t.footer.enlaceInicio}</Link></li>
            <li><Link to="/servicios">{t.footer.enlaceServicios}</Link></li>
            <li><Link to="/sobre-nosotros">{t.footer.enlaceNosotros}</Link></li>
            <li><Link to="/contacto">{t.footer.enlaceContacto}</Link></li>
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">{t.footer.tituloServicios}</h2>
          <ul className="footer__list footer__list--plain">
            {t.footer.servicios.map((servicio) => (
              <li key={servicio}>{servicio}</li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h2 className="footer__title">{t.footer.tituloContacto}</h2>
          <ul className="footer__list">
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li className="footer__plain">{t.footer.alcance}</li>
            <li className="footer__plain">{t.footer.horario}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>&copy; {new Date().getFullYear()} {site.name}. {t.footer.derechos}</p>
        <p>{t.footer.lema}</p>

        {/*
          Única vía del sitio público para volver a abrir el aviso. Hace falta
          porque la decisión se guarda y el banner no vuelve solo: sin esto,
          la primera respuesta sería definitiva. Olvida la decisión y borra la
          cookie; no reactiva por su cuenta nada que se haya desactivado.
        */}
        <button
          type="button"
          className="footer__cookies"
          onClick={restablecerConsentimiento}
        >
          {t.footer.cookies}
        </button>
      </div>
    </footer>
  );
}
