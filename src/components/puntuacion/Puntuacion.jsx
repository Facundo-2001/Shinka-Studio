import { useIdioma } from '../../i18n/idioma.js';
import './Puntuacion.css';

/**
 * Calificación con estrellas. Expone el valor como texto accesible
 * para lectores de pantalla además de mostrarlo visualmente.
 */
export default function Puntuacion({ puntuacion = 0, total = 5 }) {
  const { t } = useIdioma();

  return (
    <div
      className="puntuacion"
      role="img"
      aria-label={t.puntuacion.aria(puntuacion, total)}
    >
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`puntuacion__estrella ${index < puntuacion ? 'is-llena' : ''}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}
