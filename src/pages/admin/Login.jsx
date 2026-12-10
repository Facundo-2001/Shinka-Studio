import { useState } from 'react';
import Boton from '../../components/boton/Boton';

/* =========================================================
   Login del panel.

   Los mensajes de error los redacta el servidor (incluido el conteo de
   intentos que quedan) y se muestran tal cual: no se inventan textos acá,
   para que lo que lee la persona coincida con lo que de verdad pasó.

   El panel queda en español: es una pantalla interna, no la parte pública
   del sitio, y no tiene el botón de idioma del header.
========================================================= */

/* Mismo trazo que los iconos de la barra lateral (./componentes/Iconos.jsx):
   heredan el color con `currentColor` y el hover se resuelve en CSS. */
const trazo = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

function IconoOjo() {
  return (
    <svg {...trazo}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3.25" />
    </svg>
  );
}

function IconoOjoTachado() {
  return (
    <svg {...trazo}>
      <path d="M9.9 5.8A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-2.4 3.2" />
      <path d="M6.3 7.9A17.8 17.8 0 0 0 2.5 12S6 18.5 12 18.5c1.4 0 2.6-.3 3.7-.8" />
      <path d="M9.9 9.9a3.25 3.25 0 0 0 4.3 4.3" />
      <path d="M3.5 3.5l17 17" />
    </svg>
  );
}

export default function Login({ onEntrar, error, enviando = false }) {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');

  /**
   * Ver la contraseña en claro. Arranca oculta siempre: el estado no se
   * guarda entre visitas a propósito, porque dejarla visible por defecto
   * es un riesgo que la persona no pidió.
   */
  const [verPassword, setVerPassword] = useState(false);

  function alEnviar(evento) {
    evento.preventDefault();
    if (enviando) return;
    onEntrar(usuario.trim(), password);
  }

  return (
    <div className="login">
      <form className="login__caja" onSubmit={alEnviar}>
        <h1 className="login__titulo">Panel de métricas</h1>
        <p className="login__intro">Entrá con tu usuario para ver las visitas del sitio.</p>

        {/*
          Etiqueta con `htmlFor` en lugar de envolver el campo: el botón del
          ojo vive al lado del input, y dentro de un <label> cada clic sobre
          él se reenviaría también al campo.
        */}
        <div className="login__campo">
          <label className="login__etiqueta" htmlFor="login-usuario">Usuario</label>
          <input
            id="login-usuario"
            className="login__input"
            type="text"
            name="usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck="false"
            required
          />
        </div>

        <div className="login__campo">
          <label className="login__etiqueta" htmlFor="login-password">Contraseña</label>

          <div className="login__campo-con-boton">
            <input
              id="login-password"
              className="login__input login__input--con-boton"
              type={verPassword ? 'text' : 'password'}
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              autoCapitalize="none"
              spellCheck="false"
              required
            />

            {/*
              El nombre accesible cambia con el estado y dice qué va a pasar
              al apretarlo, que es lo que necesita quien no ve el dibujo.
            */}
            <button
              type="button"
              className="login__ojo"
              onClick={() => setVerPassword((visible) => !visible)}
              aria-label={verPassword ? 'Ocultar la contraseña' : 'Mostrar la contraseña'}
              aria-controls="login-password"
              title={verPassword ? 'Ocultar la contraseña' : 'Mostrar la contraseña'}
            >
              {verPassword ? <IconoOjoTachado /> : <IconoOjo />}
            </button>
          </div>
        </div>

        {error && (
          <p className="login__error" role="alert">
            {error}
          </p>
        )}

        <Boton
          type="submit"
          variant="primary"
          size="md"
          className="login__boton"
          disabled={enviando}
        >
          {enviando ? 'Entrando…' : 'Entrar'}
        </Boton>
      </form>
    </div>
  );
}
