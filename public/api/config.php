<?php
/**
 * CONFIGURACIÓN LOCAL DE PRUEBA — NO SUBIR AL HOSTING.
 *
 * Apunta a la MariaDB de prueba (instancia aislada en el puerto 3307, con su
 * propio datadir, para no tocar los datos de otros proyectos).
 * Este archivo está en .gitignore. Para producción se crea uno nuevo con los
 * datos reales de hPanel, tal como explica el README.
 */

return [
    'db' => [
        'host'     => '127.0.0.1',
        'nombre'   => 'shinka_local',
        'usuario'  => 'shinka',
        'password' => 'prueba-local-2026',
        'puerto'   => 3307,
    ],

    'salt' => 'b541c86171a9003e0602725d99ce2263b696c2c9992b7844',

    'zona_horaria' => 'America/Argentina/Buenos_Aires',

    'geo' => true,

    // En local se agregan localhost y 127.0.0.1 para que pasen los chequeos de origen.
    'dominios_propios' => ['shinkastudio.dev', 'www.shinkastudio.dev', 'localhost', '127.0.0.1'],

    'minutos_sesion' => 120,
];
