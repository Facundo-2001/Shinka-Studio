import { Outlet } from 'react-router-dom';
import Header from '../header/Header';
import Footer from '../footer/Footer';
import BotonWhatsApp from '../whatsapp/BotonWhatsApp';
import BannerCookies from '../cookies/BannerCookies';
import useRegistrarVisita from '../../analitica/useRegistrarVisita.js';
import { useIdioma } from '../../i18n/idioma.js';
import './Layout.css';

export default function Layout() {
  const { t } = useIdioma();

  /**
   * Registro de visitas. Va acá y no en App para que el panel (/admin, que
   * está fuera del Layout) no se cuente a sí mismo.
   */
  useRegistrarVisita();

  return (
    <>
      <a className="skip-link" href="#contenido">{t.layout.saltarContenido}</a>

      {/*
        Temprano en el DOM a propósito, aunque se dibuje abajo: así quien
        navega con teclado o lector de pantalla se encuentra el aviso cuando
        todavía puede decidir, y no después de recorrer todo el sitio.
        Se dibuja solo si no hay una respuesta guardada.
      */}
      <BannerCookies />

      <Header />

      <main id="contenido" className="layout-main">
        <Outlet />
      </main>

      <Footer />
      <BotonWhatsApp />
    </>
  );
}
