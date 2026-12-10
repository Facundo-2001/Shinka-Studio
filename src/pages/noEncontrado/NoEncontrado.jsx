import Boton from '../../components/boton/Boton.jsx';
import Seo from '../../seo/Seo.jsx';
import { useIdioma } from '../../i18n/idioma.js';
import './NoEncontrado.css';

export default function NoEncontrado() {
  const { t } = useIdioma();

  return (
    <>
      <Seo
        title={t.seo.noEncontrado.title}
        description={t.seo.noEncontrado.description}
        path="/404"
        noindex
      />

      <section className="page-hero no-encontrado">
        <div className="container page-hero__inner">
          <span className="no-encontrado__codigo" aria-hidden="true">404</span>
          <h1>{t.noEncontrado.titulo}</h1>
          <p className="page-hero__lead">{t.noEncontrado.lead}</p>
          <div className="page-hero__actions">
            <Boton to="/" variant="accent" size="lg">{t.noEncontrado.botonInicio}</Boton>
            <Boton to="/contacto" variant="ghost" size="lg">{t.noEncontrado.botonContacto}</Boton>
          </div>
        </div>
      </section>
    </>
  );
}
