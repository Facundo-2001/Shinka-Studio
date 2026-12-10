import { createContext, useContext } from 'react';
import es from './es.js';
import en from './en.js';

/* =========================================================
   Idioma del sitio (ES / EN).

   El contenido vive en ./es.js y ./en.js; acá sólo se decide cuál de los
   dos está activo y se recuerda la elección.

   Se expone como store externo (`suscribir` + `leerIdioma`), igual que
   ../analitica/preferencias.js, para poder leerlo con useSyncExternalStore.
   Esto no es decoración: resuelve el problema de la hidratación.

   El build prerenderiza cada ruta a HTML estático en español
   (scripts/prerender.mjs) y React hidrata ese HTML. Si el primer render del
   cliente dibujara inglés, no coincidiría con el HTML servido y React
   descartaría la hidratación de ese árbol. `useSyncExternalStore` ya maneja
   justo este caso: durante la hidratación usa `leerEnServidor` —que siempre
   devuelve español, igual que el HTML— y recién después pasa a la
   instantánea del cliente con la preferencia guardada.

   El idioma NO cambia la URL: es la misma ruta con otro texto. El español
   sigue siendo la versión canónica e indexable, que es lo que ya dicen el
   sitemap y las etiquetas que escribe el prerenderizado.
========================================================= */

export const IDIOMAS = { es, en };
export const IDIOMA_POR_DEFECTO = 'es';
export const CLAVE_IDIOMA = 'shinka_idioma';

/** Instantánea del cliente: la preferencia guardada, o español. */
export function leerIdioma() {
  try {
    const guardado = localStorage.getItem(CLAVE_IDIOMA);
    return guardado && IDIOMAS[guardado] ? guardado : IDIOMA_POR_DEFECTO;
  } catch {
    // Ventana privada o almacenamiento bloqueado: no es un error, es que no hay.
    return IDIOMA_POR_DEFECTO;
  }
}

/**
 * Instantánea para el render del servidor y para la hidratación. Es el
 * idioma en el que está escrito el HTML estático, así que es fijo.
 */
export const leerEnServidor = () => IDIOMA_POR_DEFECTO;

const oyentes = new Set();

/** Suscripción para useSyncExternalStore. Escucha también otras pestañas. */
export function suscribir(oyente) {
  oyentes.add(oyente);

  const alCambiarOtraPestania = (evento) => {
    if (evento.key === null || evento.key === CLAVE_IDIOMA) oyente();
  };

  window.addEventListener('storage', alCambiarOtraPestania);

  return () => {
    oyentes.delete(oyente);
    window.removeEventListener('storage', alCambiarOtraPestania);
  };
}

/** Fija el idioma y lo recuerda en este navegador. */
export function definirIdioma(codigo) {
  if (!IDIOMAS[codigo]) return;

  try {
    localStorage.setItem(CLAVE_IDIOMA, codigo);
  } catch {
    // Si no se puede guardar, el idioma igual funciona hasta recargar.
  }

  // El evento `storage` solo llega a las otras pestañas: a esta hay que avisarle.
  oyentes.forEach((oyente) => oyente());
}

/** Pasa al otro idioma. Con dos, alternar es toda la lógica que hace falta. */
export function alternarIdioma() {
  definirIdioma(leerIdioma() === 'es' ? 'en' : 'es');
}

export const IdiomaContext = createContext(null);

/**
 * Devuelve `{ idioma, t, cambiarIdioma, alternarIdioma }`.
 * `t` es el diccionario completo del idioma activo: se usa como `t.home.hero.lead`.
 */
export function useIdioma() {
  const valor = useContext(IdiomaContext);
  if (!valor) {
    throw new Error('useIdioma() necesita estar dentro de <IdiomaProvider>.');
  }
  return valor;
}
