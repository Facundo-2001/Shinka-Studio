import { useId, useState, useSyncExternalStore } from 'react';
import {
  SIN_RESPONDER,
  leerConsentimiento,
  leerEnServidor,
  otorgarConsentimiento,
  rechazarConsentimiento,
  suscribir,
} from '../../analitica/consentimiento.js';
import {
  definirRegistroDesactivado,
  leerEnServidor as leerRegistroEnServidor,
  registroDesactivado,
  suscribir as suscribirRegistro,
} from '../../analitica/preferencias.js';
import { useIdioma } from '../../i18n/idioma.js';
import './BannerCookies.css';

/**
 * Banner de cookies.
 *
 * EL TEXTO ES PARTE DEL CONTRATO, no decoración: describe exactamente qué
 * hace el sistema. Si alguna vez una métrica pasa del conteo anónimo a
 * depender de la cookie (o al revés), hay que corregir este texto en el
 * mismo commit. Ver el encabezado de ../../analitica/consentimiento.js.
 *
 * Las tres opciones no son dos y media: son tres niveles reales.
 *   Aceptar            → conteo anónimo + cookie (habilita "cuánta gente vuelve")
 *   Seguir sin cookies → conteo anónimo solo, que es lo que hace el sitio hoy
 *   No contar          → nada, ni anónimo (interruptor de ./preferencias.js)
 *
 * No es modal a propósito: no tapa el contenido ni atrapa el foco. Un aviso
 * que secuestra la página para poder leerla es una forma de presionar por el
 * sí, y acá el no tiene consecuencias chicas y honestas.
 */
export default function BannerCookies() {
  const { t } = useIdioma();
  const estado = useSyncExternalStore(suscribir, leerConsentimiento, leerEnServidor);

  /**
   * El interruptor de "no contar mis visitas" se lee acá y no solo en el hook
   * de registro porque el banner tiene que poder DESHACERLO.
   *
   * Sin esto queda una puerta de ida: el interruptor se puede activar desde el
   * banner, pero el sitio público no ofrece ninguna forma de volver atrás
   * (vive en localStorage, y la otra forma de tocarlo está dentro del panel
   * de administración, al que el visitante no entra).
   */
  const sinRegistro = useSyncExternalStore(
    suscribirRegistro,
    registroDesactivado,
    leerRegistroEnServidor,
  );

  const [detalle, setDetalle] = useState(false);
  const titulo = useId();
  const descripcion = useId();

  /**
   * Una sola condición alcanza, y no hace falta ningún efecto que espere el
   * montaje: el store ya devuelve NO_PREGUNTAR cuando se renderiza en el
   * servidor y cuando el navegador no puede guardar la decisión. Las dos
   * situaciones terminan acá, en no dibujar nada.
   *
   * (Antes esto era un `useEffect` con `setState`, que además de disparar un
   * render en cascada ponía la comprobación en el lugar equivocado: es estado
   * externo, así que va en el store.)
   */
  if (estado !== SIN_RESPONDER) return null;

  const caja = (contenido) => (
    <section
      className="cookies"
      role="region"
      aria-labelledby={titulo}
      aria-describedby={descripcion}
    >
      <div className="cookies__caja">{contenido}</div>
    </section>
  );

  /**
   * Caso especial: ya pidió quedar afuera por completo.
   *
   * Ofrecerle "aceptar la cookie" sería mentirle, porque el opt-out gana y no
   * se registraría nada igual. Así que el banner cambia de tema: le dice en
   * qué estado está y le da la vuelta atrás.
   */
  if (sinRegistro) {
    return caja(
      <>
        <h2 id={titulo} className="cookies__titulo">{t.cookies.fueraTitulo}</h2>

        <div id={descripcion} className="cookies__texto">
          <p>{t.cookies.fueraTexto}</p>
        </div>

        <div className="cookies__acciones">
          <button
            type="button"
            className="cookies__boton cookies__boton--si"
            onClick={() => definirRegistroDesactivado(false)}
          >
            {t.cookies.fueraVolver}
          </button>

          <button
            type="button"
            className="cookies__boton cookies__boton--no"
            onClick={rechazarConsentimiento}
          >
            {t.cookies.fueraDejar}
          </button>
        </div>
      </>,
    );
  }

  const noContar = () => {
    definirRegistroDesactivado(true);
    // También cuenta como respuesta al banner, para que no vuelva a aparecer.
    rechazarConsentimiento();
  };

  return caja(
    <>
      <h2 id={titulo} className="cookies__titulo">{t.cookies.titulo}</h2>

      <div id={descripcion} className="cookies__texto">
        <p>{t.cookies.texto1}</p>
        <p>{t.cookies.texto2}</p>
      </div>

      {detalle && <p className="cookies__detalle">{t.cookies.detalle}</p>}

      <div className="cookies__acciones">
        <button
          type="button"
          className="cookies__boton cookies__boton--si"
          onClick={otorgarConsentimiento}
        >
          {t.cookies.aceptar}
        </button>

        <button
          type="button"
          className="cookies__boton cookies__boton--no"
          onClick={rechazarConsentimiento}
        >
          {t.cookies.rechazar}
        </button>

        {detalle ? (
          <button
            type="button"
            className="cookies__boton cookies__boton--fuera"
            onClick={noContar}
          >
            {t.cookies.noContar}
          </button>
        ) : (
          <button
            type="button"
            className="cookies__mas"
            aria-expanded="false"
            onClick={() => setDetalle(true)}
          >
            {t.cookies.masOpciones}
          </button>
        )}
      </div>
    </>,
  );
}
