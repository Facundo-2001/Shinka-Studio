import { variacion as formatearVariacion } from '../formato.js';

/* =========================================================
   Tarjeta de resumen.

   `heroica` marca la única cifra grande de toda la vista: si todas gritan,
   ninguna se escucha. El resto va en tamaño normal.

   `cambio` puede ser null y eso NO es 0%: significa que el período anterior
   fue cero y no hay con qué comparar. Se dice con palabras, en gris.

   EL COLOR DE LA VARIACIÓN NO ES EL ÚNICO CANAL
   Sube en verde, baja en ámbar, pero el signo (+/−) ya está en el texto que
   escribe `variacion()`. Quien no distinga los dos colores lee lo mismo.
   Ámbar y no rojo: una baja de visitas es un dato a mirar, no una alarma.
========================================================= */

export default function TarjetaResumen({
  etiqueta,
  valor,
  cambio,
  periodo,
  pie,
  heroica = false,
}) {
  const texto = formatearVariacion(cambio);

  /* Tres estados posibles, no dos: sin dato, en alza y a la baja. El 0% exacto
     cae en "a la baja" por descarte, y está bien que no se pinte de verde. */
  const tendencia =
    texto === null ? 'sin-dato' : cambio > 0 ? 'sube' : 'baja';

  return (
    <article className={`tarjeta${heroica ? ' tarjeta--heroica' : ''}`}>
      <p className="tarjeta__etiqueta">{etiqueta}</p>
      <p className="tarjeta__valor">{valor}</p>

      {cambio !== undefined &&
        (texto === null ? (
          <p className="tarjeta__cambio tarjeta__cambio--sin-dato">
            Sin comparación: el período anterior fue cero.
          </p>
        ) : (
          /* La cifra va en el chip y la referencia al lado, en gris: dentro
             del chip, "vs. los 30 días anteriores" lo parte en dos líneas y
             el color deja de leerse como un estado. */
          <p className="tarjeta__cambio">
            <span className={`tarjeta__chip tarjeta__chip--${tendencia}`}>{texto}</span>
            <span className="tarjeta__periodo">vs. {periodo}</span>
          </p>
        ))}

      {pie && <p className="tarjeta__pie">{pie}</p>}
    </article>
  );
}
