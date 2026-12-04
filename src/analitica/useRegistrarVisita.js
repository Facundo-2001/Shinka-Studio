import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { registroDesactivado } from './preferencias.js';
import { OTORGADO, SIN_RESPONDER, cookieId, leerConsentimiento } from './consentimiento.js';

/**
 * Registra una visita al montar y en cada cambio de ruta.
 *
 * Se monta en Layout, no en App: así el panel (/admin, que va fuera del
 * Layout) queda fuera del conteo por construcción. El servidor igual
 * descarta /admin y /admin/* por si acaso.
 *
 * El pedido falla siempre en silencio: un error de analítica no puede
 * romper la página ni ensuciar la consola del visitante.
 */
export default function useRegistrarVisita() {
  const { pathname } = useLocation();

  /**
   * Última ruta enviada. Hace falta porque en desarrollo StrictMode monta
   * los efectos dos veces y sin esto cada visita se contaría doble. El ref
   * sobrevive al doble montaje simulado; el efecto, no.
   */
  const ultimaRuta = useRef(null);

  useEffect(() => {
    if (ultimaRuta.current === pathname) return;
    ultimaRuta.current = pathname;

    /**
     * El opt-out gana sobre el consentimiento, siempre y en este orden.
     *
     * Quien pidió "no contar mis visitas" no se registra ni habiendo aceptado
     * la cookie: aceptar es permiso para una cookie, no una revocación del
     * pedido de quedar afuera. Si se invierte este orden, el interruptor deja
     * de funcionar para quien aceptó, que es justo el caso que importa.
     */
    if (registroDesactivado()) return;

    const consentimiento = leerConsentimiento();

    /**
     * El identificador solo se manda si hay un sí explícito. El servidor
     * vuelve a comprobarlo y lo descarta igual si no lo hay, pero no tiene
     * sentido enviarlo para que lo tire.
     */
    const id = consentimiento === OTORGADO ? cookieId() : null;

    fetch('/api/track.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      // keepalive deja el pedido en vuelo si la pestaña se cierra enseguida.
      keepalive: true,
      body: JSON.stringify({
        ruta: pathname,
        /**
         * Los dos campos se omiten si todavía no respondió: el servidor lee
         * la ausencia como "sin responder", que es exactamente el estado.
         *
         * SESGO CONOCIDO: la página en la que aparece el banner ya se
         * registró antes de que hubiera respuesta, y este efecto no se vuelve
         * a disparar sin cambio de ruta. Así que quien acepta y se va sin ver
         * otra página queda contado como "sin responder". Se eligió esto
         * antes que reenviar la visita, que la contaría dos veces: inflar las
         * visitas es peor que subestimar la tasa de aceptación.
         */
        ...(consentimiento !== SIN_RESPONDER && { consentimiento }),
        ...(id !== null && { cookie_id: id }),
        // Se manda crudo: la atribución de primer contacto la hace el
        // servidor, por visitante y por día. Resolverlo acá inflaría los
        // orígenes en cada navegación interna de la SPA.
        referrer: document.referrer,
      }),
    }).catch(() => {});
    // La respuesta es 204 sin cuerpo: no hay nada que leer.
  }, [pathname]);
}
