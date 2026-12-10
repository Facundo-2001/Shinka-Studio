import { useCallback, useEffect, useState } from 'react';
import { useIdioma } from '../../i18n/idioma.js';
import './BannerHero.css';

/* =========================================================
   Banner del hero.

   Es el FONDO del hero, no una figura al costado: ocupa la mitad derecha
   a sangre y el texto va por delante. Las imágenes se funden una sobre
   otra, en lugar del carrusel de cintas del portfolio: acá no se está
   "pasando" por una lista, se está mostrando UNA pieza que cambia.

   El borde izquierdo se desvanece con una máscara, así la imagen se funde
   con el fondo del hero en vez de cortarse en una línea recta. Por eso la
   máscara va en `.banner__capas` y no en todo el componente: si envolviera
   también a los controles, se desvanecerían con ella.

   Cada imagen declara su `foco`: con `object-fit: cover` el recorte se
   corre hacia donde está lo que importa —el encabezado, en la captura de
   un sitio— en lugar de quedar siempre al centro.

   Peso: `loading="lazy"` no sirve acá, porque todas las imágenes están
   dentro de la pantalla desde el primer momento (son transparentes, no
   están fuera de vista) y el navegador las pediría todas juntas. Por eso
   se monta sólo hasta la siguiente a la que se vio: se entra bajando una
   imagen y el resto van llegando con el intervalo de sobra cada una.

   Accesibilidad:
   - Hay un botón de pausa de verdad, no sólo pausa al pasar el mouse. Un
     contenido que se mueve solo y no se puede detener incumple el criterio
     2.2.2 de las WCAG.
   - Con `prefers-reduced-motion` no rota solo: se queda en la primera y se
     cambia a mano.
   - Las imágenes que no están a la vista van con `aria-hidden`, así el
     lector de pantalla lee una sola.
========================================================= */

export default function BannerHero({ imagenes = [], intervalo = 5000, label }) {
  const { t } = useIdioma();

  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [enEspera, setEnEspera] = useState(false); // mouse encima o foco adentro
  const [menosMovimiento, setMenosMovimiento] = useState(false);

  /*
    Índice más alto que se llegó a mostrar. Se ajusta durante el render
    —el patrón que React recomienda para derivar estado de un valor que
    cambia, en lugar de un efecto con setState— y decide qué <img> están
    montadas: las vistas más la siguiente.
  */
  const [maxVisto, setMaxVisto] = useState(0);
  if (actual > maxVisto) setMaxVisto(actual);

  // La consulta va en un efecto: durante el prerenderizado no hay window.
  useEffect(() => {
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    const alCambiar = () => setMenosMovimiento(consulta.matches);

    alCambiar();
    consulta.addEventListener('change', alCambiar);
    return () => consulta.removeEventListener('change', alCambiar);
  }, []);

  const total = imagenes.length;

  const irA = useCallback(
    (indice) => {
      if (total === 0) return;
      setActual(((indice % total) + total) % total);
    },
    [total],
  );

  const detenido = pausado || enEspera || menosMovimiento;

  useEffect(() => {
    if (detenido || total <= 1) return undefined;

    const temporizador = setInterval(() => {
      setActual((indice) => (indice + 1) % total);
    }, intervalo);

    return () => clearInterval(temporizador);
  }, [detenido, intervalo, total]);

  if (total === 0) return null;

  const alTeclear = (evento) => {
    if (evento.key === 'ArrowRight') {
      evento.preventDefault();
      irA(actual + 1);
    } else if (evento.key === 'ArrowLeft') {
      evento.preventDefault();
      irA(actual - 1);
    }
  };

  return (
    <div
      className="banner"
      role="group"
      aria-roledescription={t.banner.roldescripcion}
      aria-label={label || t.banner.label}
      onMouseEnter={() => setEnEspera(true)}
      onMouseLeave={() => setEnEspera(false)}
      onFocusCapture={() => setEnEspera(true)}
      onBlurCapture={() => setEnEspera(false)}
      onKeyDown={alTeclear}
    >
      <div className="banner__marco">
        <div className="banner__capas">
          {imagenes.map((imagen, indice) => {
            if (indice > maxVisto + 1) return null;

            const visible = indice === actual;
            // Sólo la primera se pide con prioridad: es la que se ve al entrar.
            const primera = indice === 0;

            return (
              <img
                key={imagen.src}
                className={`banner__img ${visible ? 'is-visible' : ''}`}
                src={imagen.src}
                alt={imagen.alt}
                style={{ objectPosition: imagen.foco || 'center' }}
                decoding={primera ? 'sync' : 'async'}
                fetchPriority={primera ? 'high' : 'low'}
                aria-hidden={!visible}
              />
            );
          })}
        </div>

        {/* Oscurecido abajo para que los controles se lean sobre cualquier imagen. */}
        <span className="banner__velo" aria-hidden="true" />

        <div className="banner__controles">
          <button
            type="button"
            className="banner__pausa"
            onClick={() => setPausado((valor) => !valor)}
            aria-label={pausado ? t.banner.reanudar : t.banner.pausar}
            title={pausado ? t.banner.reanudar : t.banner.pausar}
          >
            <span className="banner__pausa-icono" aria-hidden="true">
              {pausado ? (
                <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                  <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
                  <path d="M8 5h3v14H8V5Zm5 0h3v14h-3V5Z" />
                </svg>
              )}
            </span>
          </button>

          <ul className="banner__puntos">
            {imagenes.map((imagen, indice) => (
              <li key={imagen.src}>
                <button
                  type="button"
                  className={`banner__punto ${indice === actual ? 'is-activo' : ''}`}
                  onClick={() => irA(indice)}
                  aria-label={t.banner.irA(indice + 1, total)}
                  aria-current={indice === actual}
                >
                  {/*
                    La barra sólo se dibuja en el punto activo y mientras algo
                    rota: es el tiempo que falta para el cambio, y si no hay
                    cambio no tiene nada que contar.
                  */}
                  {indice === actual && !detenido && (
                    <span
                      className="banner__punto-progreso"
                      key={actual}
                      style={{ animationDuration: `${intervalo}ms` }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
