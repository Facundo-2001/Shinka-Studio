<?php
/**
 * Corre todo el arnés y devuelve un código de salida distinto de cero si algo
 * falló, para poder usarlo en un gancho de pre-commit o en integración
 * continua.
 *
 *     php tests/correr.php          # todo
 *     php tests/correr.php --puras  # solo lo que no necesita base ni servidor
 *
 * Cada prueba corre en su propio proceso a propósito: así una que muera con un
 * error fatal no se lleva puestas las demás, y el estado global de una no
 * contamina a la siguiente.
 */

declare(strict_types=1);

$solo_puras = in_array('--puras', $argv, true);

/** [archivo, necesita base, necesita servidor HTTP] */
$pruebas = [
    ['unidad.php',         false, false],
    ['esquema.php',        true,  false],
    ['migracion.php',      true,  false],
    ['consentimiento.php', true,  true],
    ['stats.php',          true,  true],
];

$fallaron = [];
$corridas = 0;

foreach ($pruebas as [$archivo, $necesita_base, $necesita_servidor]) {
    if ($solo_puras && ($necesita_base || $necesita_servidor)) {
        echo "  (salteada: $archivo necesita base de datos" .
            ($necesita_servidor ? ' y servidor' : '') . ")\n";
        continue;
    }

    $ruta = __DIR__ . '/' . $archivo;

    echo "\n>>> php tests/$archivo\n";
    $codigo = 0;
    passthru(escapeshellarg(PHP_BINARY) . ' ' . escapeshellarg($ruta), $codigo);

    $corridas++;

    /**
     * El código 2 lo usan las pruebas para decir "no están dadas las
     * condiciones" (falta config.php, o no hay nada escuchando en el 8000).
     * Se distingue de un fallo real: no es que el código esté mal, es que el
     * entorno no está listo, y confundir las dos cosas hace perder una tarde.
     */
    if ($codigo === 2) {
        $fallaron[] = "$archivo (entorno no listo)";
    } elseif ($codigo !== 0) {
        $fallaron[] = $archivo;
    }
}

echo "\n" . str_repeat('=', 52) . "\n";

if ($fallaron === []) {
    echo "TODO OK — $corridas archivos de prueba\n";
    exit(0);
}

echo 'FALLARON ' . count($fallaron) . " de $corridas:\n";
foreach ($fallaron as $archivo) {
    echo "  - $archivo\n";
}

exit(1);
