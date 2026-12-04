<?php
/**
 * Arnés mínimo de pruebas. Sin dependencias: corre con `php` y nada más.
 *
 * POR QUÉ ESTÁ VERSIONADO: ya existió una tanda de comprobaciones equivalente
 * que vivía en archivos sueltos fuera del repositorio, y se perdió al borrarse
 * el directorio temporal donde estaba. Reconstruirla costó más que escribirla.
 * Si agregás comprobaciones, agregalas acá.
 */

declare(strict_types=1);

final class Marcador
{
    public static int $ok = 0;
    /** @var string[] */
    public static array $fallos = [];
}

/** Representación legible para el mensaje de fallo. */
function repr($valor): string
{
    if (is_array($valor)) {
        return json_encode($valor, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    if ($valor === null) {
        return 'null';
    }
    if (is_bool($valor)) {
        return $valor ? 'true' : 'false';
    }

    return var_export($valor, true);
}

/**
 * Comparación estricta (===) a propósito: con == , '0' pasaría por 0 y null
 * por false, que es justo la clase de confusión que estas pruebas buscan.
 */
function igual($obtenido, $esperado, string $caso): void
{
    if ($obtenido === $esperado) {
        Marcador::$ok++;

        return;
    }

    Marcador::$fallos[] = sprintf(
        "%s\n          esperaba: %s\n          obtuvo:   %s",
        $caso,
        repr($esperado),
        repr($obtenido)
    );
}

function cierto($condicion, string $caso): void
{
    igual($condicion, true, $caso);
}

function falso($condicion, string $caso): void
{
    igual($condicion, false, $caso);
}

/** Imprime el resultado y devuelve el código de salida (0 ok, 1 hubo fallos). */
function resumen(string $titulo): int
{
    $fallos = count(Marcador::$fallos);
    $total  = Marcador::$ok + $fallos;

    echo "\n" . $titulo . "\n" . str_repeat('=', max(strlen($titulo), 52)) . "\n";

    foreach (Marcador::$fallos as $i => $detalle) {
        echo '  FALLO ' . ($i + 1) . ': ' . $detalle . "\n";
    }

    printf(
        "  %d de %d comprobaciones OK%s\n",
        Marcador::$ok,
        $total,
        $fallos > 0 ? "  <<< $fallos FALLARON" : ''
    );

    return $fallos > 0 ? 1 : 0;
}

/**
 * Carga la base común de la API. Define SHINKA_API porque comun.php se niega
 * a cargarse sin eso (es su defensa contra que se sirva por HTTP).
 */
function cargar_api(): void
{
    if (!defined('SHINKA_API')) {
        define('SHINKA_API', true);
    }

    require_once __DIR__ . '/../../public/api/lib/comun.php';
}

/**
 * PDO contra una base cualquiera, con las credenciales de `api/config.php`.
 *
 * Las pruebas de esquema necesitan abrir bases distintas de la configurada
 * (una creada con el .sql y otra creada por PHP, para compararlas), y `db()`
 * siempre abre la de la configuración. De ahí esta función aparte.
 */
function pdo_prueba(string $base): PDO
{
    $ruta = __DIR__ . '/../../public/api/config.php';

    if (!is_file($ruta)) {
        fwrite(STDERR, "Falta public/api/config.php. Ver README, sección Desarrollo local.\n");
        exit(2);
    }

    $cfg = require $ruta;
    $db  = $cfg['db'];

    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
        $db['host'],
        (int) ($db['puerto'] ?? 3306),
        $base
    );

    return new PDO($dsn, $db['usuario'], $db['password'], [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
        /**
         * Solo en las pruebas. Estas leen con fetch() de a una fila y después
         * siguen consultando; sin el buffer, la conexión rechaza la consulta
         * siguiente con "unbuffered queries are active". La conexión de
         * producción (db() en comun.php) no lo necesita y no lo trae.
         */
        PDO::MYSQL_ATTR_USE_BUFFERED_QUERY => true,
    ]);
}

/** Ejecuta un archivo .sql sentencia por sentencia. */
function correr_sql(PDO $db, string $ruta): void
{
    $contenido = file_get_contents($ruta);
    if ($contenido === false) {
        throw new RuntimeException("No se pudo leer $ruta");
    }

    /**
     * Se parte por `;` a fin de línea. Alcanza para estos archivos, que no
     * tienen procedimientos ni cuerpos con `;` adentro. No es un parser de SQL
     * y no pretende serlo.
     */
    foreach (preg_split('/;\s*\R/', $contenido) as $sentencia) {
        // Saca los comentarios de línea para no mandar sentencias vacías.
        $limpia = preg_replace('/^\s*--.*$/m', '', $sentencia);
        $limpia = trim((string) $limpia);

        if ($limpia === '' || $limpia === ';') {
            continue;
        }

        /**
         * Las sentencias que devuelven filas (los `SHOW` de comprobación al
         * final de los archivos) se consumen con query()+fetchAll(). Con
         * exec() el resultado queda sin leer y la conexión rechaza la
         * consulta siguiente.
         */
        if (preg_match('/^(SHOW|SELECT|DESCRIBE|EXPLAIN)\b/i', $limpia) === 1) {
            $db->query($limpia)->fetchAll();
            continue;
        }

        $db->exec($limpia);
    }
}
