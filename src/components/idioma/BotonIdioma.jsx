import { useIdioma } from '../../i18n/idioma.js';
import './BotonIdioma.css';

/* =========================================================
   Cambio de idioma ES / EN.

   Un solo botón, no dos: la acción es "pasar al otro idioma", y con dos
   idiomas el estado se lee solo en cuál de las dos siglas está encendida.
   Las siglas son decorativas para la accesibilidad (`aria-hidden`): el
   nombre accesible lo pone `aria-label`, que dice qué va a pasar al
   apretarlo y no sólo qué idioma hay ahora.

   Cada sigla lleva su propio `lang`, así un lector de pantalla pronuncia
   "EN" en inglés y no como si fuera una palabra en español.
========================================================= */

export default function BotonIdioma({ className = '' }) {
  const { idioma, t, alternarIdioma } = useIdioma();

  return (
    <button
      type="button"
      className={`idioma ${className}`.trim()}
      onClick={alternarIdioma}
      aria-label={t.idioma.aria}
      title={t.idioma.titulo}
    >
      <span
        className={`idioma__opcion ${idioma === 'es' ? 'is-activo' : ''}`}
        lang="es"
        aria-hidden="true"
      >
        ES
      </span>
      <span className="idioma__separador" aria-hidden="true">/</span>
      <span
        className={`idioma__opcion ${idioma === 'en' ? 'is-activo' : ''}`}
        lang="en"
        aria-hidden="true"
      >
        EN
      </span>
    </button>
  );
}
