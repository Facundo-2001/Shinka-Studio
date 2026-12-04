/**
 * Consentimiento de cookies.
 *
 * MODELO DE DOS NIVELES. Importa entenderlo antes de tocar este archivo.
 *
 *   Nivel 1 — conteo anónimo. Ocurre SIEMPRE, sin cookies y sin consentimiento.
 *     El servidor cuenta la página vista y deriva el visitante único de
 *     sha256(sal + IP + navegador + día): no guarda la IP, no se puede
 *     revertir y cambia todos los días. Al no haber dato personal ni
 *     almacenamiento en el dispositivo, no hace falta pedir permiso.
 *     Quien así lo quiera igual puede quedar afuera por completo con
 *     `definirRegistroDesactivado(true)` de ./preferencias.js.
 *
 *   Nivel 2 — cookie propia. Solo si la persona la acepta explícitamente.
 *     Guarda un identificador aleatorio en el dispositivo durante un año.
 *     Es lo único que permite reconocer el mismo navegador en visitas de
 *     días distintos, y por lo tanto lo único que permite medir cuánta
 *     gente vuelve. Nada más depende de esto.
 *
 * Consecuencia de ese diseño: rechazar NO apaga la analítica, baja al nivel 1.
 * El texto del banner tiene que decirlo con esas palabras. Si alguna vez se
 * mueve una métrica del nivel 1 al 2 (o al revés), hay que corregir el texto
 * en el mismo commit.
 *
 * DÓNDE VIVE CADA COSA
 *   - La decisión, en localStorage. Igual que ./preferencias.js, y para poder
 *     leerla en el primer render sin parpadeo.
 *   - El identificador, en una cookie. Es el dato que el consentimiento
 *     habilita, así que borrar las cookies del sitio tiene que alcanzar para
 *     dejar de ser reconocible; si viviera en localStorage, no alcanzaría.
 */

/** Decisión de la persona. */
export const CLAVE_CONSENTIMIENTO = 'shinka_consentimiento';

/** Versión del texto consentido. Subirla vuelve a preguntar. */
export const VERSION_POLITICA = 1;
export const CLAVE_VERSION = 'shinka_consentimiento_version';

/** Cookie con el identificador persistente. */
export const NOMBRE_COOKIE = 'shinka_vid';
const DIAS_COOKIE = 365;

export const OTORGADO = 'otorgado';
export const RECHAZADO = 'rechazado';
export const SIN_RESPONDER = 'sin_responder';

/**
 * "No corresponde preguntar". Son dos situaciones distintas con la misma
 * conclusión, y por eso comparten estado:
 *
 *   - Se está renderizando en el servidor (el sitio se prerenderiza en Node),
 *     donde no hay forma de saber qué respondió esta persona. Si acá se
 *     devolviera SIN_RESPONDER, el banner quedaría horneado en el HTML
 *     estático y lo vería incluso quien ya había respondido.
 *   - El navegador no puede guardar nada (almacenamiento bloqueado). Ahí
 *     preguntar es maltratar a la persona: respondería en cada carga de
 *     página y nunca se acordaría. Sin poder recordar, el sitio se queda en
 *     el nivel que no necesita permiso.
 */
export const NO_PREGUNTAR = 'no_preguntar';

// ---------------------------------------------------------------------
//  Lectura
// ---------------------------------------------------------------------

/**
 * ¿Se puede guardar la decisión en este navegador?
 *
 * El resultado se memoriza porque la comprobación ESCRIBE una clave de prueba
 * y esta función se llama desde la instantánea del store, que React puede
 * pedir en cada render. Memorizada, la escritura ocurre una sola vez por carga
 * de página.
 */
let recordable = null;

function puedeRecordar() {
  if (recordable !== null) return recordable;

  try {
    const prueba = '__shinka_prueba__';
    localStorage.setItem(prueba, '1');
    localStorage.removeItem(prueba);
    recordable = true;
  } catch {
    // Ventana privada, cookies bloqueadas o almacenamiento lleno.
    recordable = false;
  }

  return recordable;
}

/**
 * Estado actual: 'otorgado', 'rechazado', 'sin_responder' o 'no_preguntar'.
 *
 * Devuelve un string y no un objeto a propósito: es la instantánea que lee
 * `useSyncExternalStore`, que compara con ===. Un objeto nuevo en cada
 * llamada haría re-renderizar en bucle.
 */
export function leerConsentimiento() {
  if (!puedeRecordar()) return NO_PREGUNTAR;

  try {
    const decision = localStorage.getItem(CLAVE_CONSENTIMIENTO);
    if (decision !== OTORGADO && decision !== RECHAZADO) return SIN_RESPONDER;

    // Si el texto cambió desde que respondió, la respuesta ya no aplica.
    if (Number(localStorage.getItem(CLAVE_VERSION)) !== VERSION_POLITICA) {
      return SIN_RESPONDER;
    }

    return decision;
  } catch {
    return NO_PREGUNTAR;
  }
}

/**
 * Instantánea para el prerenderizado en Node.
 *
 * `useSyncExternalStore` la usa también durante la hidratación y después pasa
 * sola a la instantánea del cliente, así que esto NO produce un desajuste: es
 * el mecanismo previsto para justamente este caso. Por eso el banner ya no
 * necesita un efecto que espere el montaje.
 */
export const leerEnServidor = () => NO_PREGUNTAR;

/** Identificador persistente, o null si no hay consentimiento. */
export function cookieId() {
  try {
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    for (const cookie of cookies) {
      const corte = cookie.indexOf('=');
      if (corte < 0) continue;
      if (cookie.slice(0, corte) === NOMBRE_COOKIE) {
        const valor = decodeURIComponent(cookie.slice(corte + 1));
        // Se valida con el mismo criterio que el servidor: 32 hex.
        return /^[0-9a-f]{32}$/.test(valor) ? valor : null;
      }
    }
  } catch {
    // document.cookie puede tirar en contextos muy restringidos.
  }

  return null;
}

// ---------------------------------------------------------------------
//  Escritura
// ---------------------------------------------------------------------

/** 16 bytes aleatorios en hexadecimal. Sin relación con la persona. */
function nuevoId() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);

  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function escribirCookie(valor, dias) {
  const vence = dias > 0 ? `max-age=${dias * 24 * 60 * 60}` : 'max-age=0';
  const seguro = location.protocol === 'https:' ? '; Secure' : '';

  document.cookie = `${NOMBRE_COOKIE}=${valor}; path=/; ${vence}; SameSite=Lax${seguro}`;
}

/**
 * Acepta la cookie. Crea el identificador si todavía no existe.
 * Devuelve el identificador en uso, o null si no se pudo escribir.
 */
export function otorgarConsentimiento() {
  let id = cookieId();

  try {
    if (id === null) {
      id = nuevoId();
      escribirCookie(id, DIAS_COOKIE);
    }

    localStorage.setItem(CLAVE_CONSENTIMIENTO, OTORGADO);
    localStorage.setItem(CLAVE_VERSION, String(VERSION_POLITICA));
  } catch {
    id = null;
  }

  // Si la cookie no se pudo escribir, no se puede afirmar que hay cookie.
  if (id !== null && cookieId() === null) id = null;

  avisar();

  return id;
}

/** Rechaza la cookie: la borra y recuerda la decisión. Sigue el nivel 1. */
export function rechazarConsentimiento() {
  try {
    escribirCookie('', 0);
    localStorage.setItem(CLAVE_CONSENTIMIENTO, RECHAZADO);
    localStorage.setItem(CLAVE_VERSION, String(VERSION_POLITICA));
  } catch {
    // Sin dónde guardar: queda en nivel 1, que es el comportamiento sin cookie.
  }

  avisar();
}

/** Olvida la decisión y borra la cookie: el banner vuelve a aparecer. */
export function restablecerConsentimiento() {
  try {
    escribirCookie('', 0);
    localStorage.removeItem(CLAVE_CONSENTIMIENTO);
    localStorage.removeItem(CLAVE_VERSION);
  } catch {
    // Nada que olvidar si no se pudo guardar.
  }

  avisar();
}

// ---------------------------------------------------------------------
//  Store para useSyncExternalStore
// ---------------------------------------------------------------------

const oyentes = new Set();

function avisar() {
  // El evento `storage` solo les llega a las otras pestañas: a esta, a mano.
  oyentes.forEach((oyente) => oyente());
}

export function suscribir(oyente) {
  oyentes.add(oyente);

  const alCambiarOtraPestania = (evento) => {
    if (
      evento.key === null ||
      evento.key === CLAVE_CONSENTIMIENTO ||
      evento.key === CLAVE_VERSION
    ) {
      oyente();
    }
  };

  window.addEventListener('storage', alCambiarOtraPestania);

  return () => {
    oyentes.delete(oyente);
    window.removeEventListener('storage', alCambiarOtraPestania);
  };
}
