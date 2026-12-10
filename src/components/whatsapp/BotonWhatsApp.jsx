import { FaWhatsapp } from 'react-icons/fa';
import { site } from '../../seo/siteConfig.js';
import { useIdioma } from '../../i18n/idioma.js';
import './BotonWhatsApp.css';

export default function BotonWhatsApp() {
  const { t } = useIdioma();
  // El mensaje precargado también va en el idioma del sitio.
  const mensaje = encodeURIComponent(t.whatsapp.mensaje);

  return (
    <a
      className="wa-float"
      href={`https://wa.me/${site.whatsapp}?text=${mensaje}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.aria}
    >
      <FaWhatsapp aria-hidden="true" />
      <span className="wa-float__label">{t.whatsapp.label}</span>
    </a>
  );
}
