/* =========================================================
   Iconos de la barra lateral.

   Trazo, no relleno: heredan el color del botón con `currentColor`, así el
   estado activo y el hover se resuelven en CSS sin tocar el SVG.

   Todos son `aria-hidden`: el nombre accesible lo pone el texto del botón,
   nunca el dibujo.
========================================================= */

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

/** Resumen: las cuatro tarjetas de cifras. */
export function IconoResumen() {
  return (
    <svg {...base}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
    </svg>
  );
}

/** Evolución: la serie temporal. */
export function IconoEvolucion() {
  return (
    <svg {...base}>
      <path d="M3 20V4" />
      <path d="M3 20h18" />
      <path d="M6.5 15.5 10 11l3 2.5 4.5-6.5" />
      <circle cx="17.5" cy="7" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Rankings: barras de distinto largo. */
export function IconoRankings() {
  return (
    <svg {...base}>
      <path d="M4 6h13" />
      <path d="M4 12h9" />
      <path d="M4 18h16" />
    </svg>
  );
}

/** Últimas visitas: lo que acaba de pasar. */
export function IconoRecientes() {
  return (
    <svg {...base}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  );
}

/** Salir de la sesión. */
export function IconoSalir() {
  return (
    <svg {...base}>
      <path d="M14 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8" />
      <path d="m16 15 4-3-4-3" />
      <path d="M20 12H10" />
    </svg>
  );
}
