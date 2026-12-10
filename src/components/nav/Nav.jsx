import { NavLink } from 'react-router-dom';
import { useIdioma } from '../../i18n/idioma.js';
import './Nav.css';

/**
 * Las rutas NO se traducen: el idioma cambia el texto, no la URL. Así los
 * enlaces compartidos siguen funcionando y el sitemap sigue siendo uno.
 */
const links = [
  { to: '/', clave: 'inicio', end: true },
  { to: '/servicios', clave: 'servicios' },
  { to: '/sobre-nosotros', clave: 'nosotros' },
  { to: '/contacto', clave: 'contacto' },
];

export default function Nav({ isOpen = false, onNavigate }) {
  const { t } = useIdioma();

  return (
    <nav
      id="menu-principal"
      className={`nav ${isOpen ? 'nav--open' : ''}`}
      aria-label={t.nav.aria}
    >
      <ul className="nav__list">
        {links.map(({ to, clave, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              onClick={onNavigate}
            >
              {t.nav[clave]}
            </NavLink>
          </li>
        ))}
      </ul>

      <NavLink to="/contacto" className="nav__cta" onClick={onNavigate}>
        {t.nav.cta}
      </NavLink>
    </nav>
  );
}
