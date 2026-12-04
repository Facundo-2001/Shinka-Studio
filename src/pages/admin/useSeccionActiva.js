import { useEffect, useState } from 'react';

/* =========================================================
   Qué sección del tablero se está mirando.

   Sirve para encender el icono correspondiente en la barra lateral. Es
   puramente decorativo: si algo de esto no está disponible, queda marcada
   la primera sección y la navegación sigue funcionando igual.

   DOS OBSERVADORES, Y POR QUÉ
   El panel pide las métricas después de montarse, así que cuando este
   efecto corre todavía no existe ninguna sección que observar. El
   MutationObserver espera a que aparezcan y recién ahí conecta el
   IntersectionObserver; después se desconecta solo.

   El `rootMargin` recorta la ventana a una franja alta: sin eso, con dos
   secciones a la vista gana la de abajo apenas asoma, y el icono activo
   parpadea mientras se scrollea.
========================================================= */

const OPCIONES = {
  threshold: [0, 0.2, 0.5, 0.9],
  rootMargin: '-12% 0px -55% 0px',
};

export default function useSeccionActiva(ids, activo = true) {
  const [actual, setActual] = useState(ids[0]);

  /* `ids` es un array nuevo en cada render si quien llama lo arma inline.
     La clave lo aplana para que el efecto no se reinicie sin motivo. */
  const clave = ids.join('|');

  useEffect(() => {
    if (!activo) return undefined;
    if (typeof document === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const lista = clave.split('|');
    const proporciones = new Map();
    let observador = null;
    let mutaciones = null;

    function alCruzar(entradas) {
      for (const entrada of entradas) {
        proporciones.set(entrada.target.id, entrada.isIntersecting ? entrada.intersectionRatio : 0);
      }

      let ganadora = null;
      let mayor = 0;
      for (const [id, proporcion] of proporciones) {
        if (proporcion > mayor) {
          mayor = proporcion;
          ganadora = id;
        }
      }

      // Si no hay ninguna en la franja, se deja encendida la última: más
      // vale una marca estable que ninguna.
      if (ganadora) setActual(ganadora);
    }

    function conectar() {
      const nodos = lista.map((id) => document.getElementById(id)).filter(Boolean);
      if (nodos.length === 0) return false;

      observador = new IntersectionObserver(alCruzar, OPCIONES);
      for (const nodo of nodos) observador.observe(nodo);
      return true;
    }

    if (!conectar()) {
      mutaciones = new MutationObserver(() => {
        if (conectar()) {
          mutaciones.disconnect();
          mutaciones = null;
        }
      });
      mutaciones.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      if (observador) observador.disconnect();
      if (mutaciones) mutaciones.disconnect();
    };
  }, [clave, activo]);

  return actual;
}
