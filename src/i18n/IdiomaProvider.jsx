import { useEffect, useMemo, useSyncExternalStore } from 'react';
import {
  IDIOMAS,
  IdiomaContext,
  alternarIdioma,
  definirIdioma,
  leerEnServidor,
  leerIdioma,
  suscribir,
} from './idioma.js';

/**
 * Pone el idioma activo al alcance de todo el árbol.
 *
 * La lógica y el por qué del store externo están en ./idioma.js. Acá sólo
 * queda la parte de React: leer el store una vez para todo el sitio (en
 * lugar de que cada componente se suscriba por su cuenta) y mantener el
 * `<html lang>` al día, que es lo que usan los lectores de pantalla para
 * elegir la voz y los buscadores para saber en qué idioma está la página.
 */
export default function IdiomaProvider({ children }) {
  const idioma = useSyncExternalStore(suscribir, leerIdioma, leerEnServidor);

  useEffect(() => {
    document.documentElement.lang = IDIOMAS[idioma].lang;
  }, [idioma]);

  const valor = useMemo(
    () => ({
      idioma,
      t: IDIOMAS[idioma],
      cambiarIdioma: definirIdioma,
      alternarIdioma,
    }),
    [idioma],
  );

  return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>;
}
