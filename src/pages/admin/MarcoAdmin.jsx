import useSeccionActiva from './useSeccionActiva.js';
import {
  IconoEvolucion,
  IconoRankings,
  IconoRecientes,
  IconoResumen,
  IconoSalir,
} from './componentes/Iconos.jsx';

/* =========================================================
   Marco del panel: barra lateral, usuario y salir.

   Va fuera del Layout del sitio, así que no tiene header público, footer
   ni botón de WhatsApp. El logo enlaza al sitio para poder volver.

   LA COLUMNA NO ES DECORACIÓN
   Cada icono baja a una sección que existe en el tablero, y el que está
   encendido es el que se está mirando (ver useSeccionActiva). No hay
   iconos de relleno: el panel tiene una sola vista y la columna no
   inventa otras.

   Sin sesión no se dibuja la navegación —no hay tablero al que bajar—,
   pero la columna sigue en su lugar con el logo, para que el login no se
   vea como una página suelta de otro sitio.
========================================================= */

const SECCIONES = [
  { id: 'resumen', etiqueta: 'Resumen', Icono: IconoResumen },
  { id: 'evolucion', etiqueta: 'Evolución', Icono: IconoEvolucion },
  { id: 'rankings', etiqueta: 'Rankings', Icono: IconoRankings },
  { id: 'recientes', etiqueta: 'Últimas visitas', Icono: IconoRecientes },
];

const IDS = SECCIONES.map((seccion) => seccion.id);

export default function MarcoAdmin({ usuario, onSalir, saliendo = false, children }) {
  const seccionActiva = useSeccionActiva(IDS, Boolean(usuario));
  const inicial = usuario && usuario.usuario ? usuario.usuario.trim().charAt(0) : '';

  return (
    <div className="admin">
      <aside className="admin__lateral">
        <a className="admin__marca admin__icono" href="/">
          <img
            className="admin__logo"
            src="/logos/logo-compacto.png"
            alt=""
            width="28"
            height="28"
          />
          <span className="admin__marca-texto">Panel de shinkastudio.dev</span>
          <span className="admin__icono-texto" aria-hidden="true">
            Ir al sitio
          </span>
        </a>

        {usuario && (
          <nav className="admin__nav" aria-label="Secciones del panel">
            {SECCIONES.map(({ id, etiqueta, Icono }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`admin__icono${
                  seccionActiva === id ? ' admin__icono--activo' : ''
                }`}
                aria-current={seccionActiva === id ? 'true' : undefined}
              >
                <Icono />
                <span className="admin__icono-texto">{etiqueta}</span>
              </a>
            ))}
          </nav>
        )}

        {usuario && (
          <div className="admin__lateral-pie">
            <span className="admin__avatar" aria-hidden="true">
              {inicial}
            </span>
            <span className="admin__usuario-nombre">{usuario.usuario}</span>

            <button
              type="button"
              className="admin__icono admin__icono--salir"
              onClick={onSalir}
              disabled={saliendo}
            >
              <IconoSalir />
              <span className="admin__icono-texto">{saliendo ? 'Saliendo…' : 'Salir'}</span>
            </button>
          </div>
        )}
      </aside>

      <div className="admin__cuerpo">
        <main className="admin__contenido">{children}</main>
      </div>
    </div>
  );
}
