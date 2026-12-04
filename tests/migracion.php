<?php
/**
 * Pruebas de la migración que agrega las columnas de la cookie a una base que
 * YA EXISTE Y TIENE DATOS.
 *
 * Es el escenario que importa y el único que puede perder información: correr
 * la migración contra una base vacía no prueba nada útil. Acá se siembran
 * filas con el esquema anterior, se migra, y se comprueba que no se perdió ni
 * se reinterpretó ninguna.
 *
 * Se prueban los DOS caminos, porque los dos existen en producción:
 *   - `docs/migracion-cookies.sql`      — pegado a mano en phpMyAdmin.
 *   - `migrar_columnas()` de comun.php  — que corre `api/instalar.php`.
 *
 * Y se comprueba que los dos son idempotentes y que son un no-op sobre una
 * base recién creada con el `.sql` nuevo, que ya trae las columnas.
 *
 *     php tests/migracion.php
 *
 * Ver tests/README.md para crear la base que usa.
 */

declare(strict_types=1);

require __DIR__ . '/lib/afirmar.php';
cargar_api();

const BASE = 'shinka_t_mig';

$db = pdo_prueba(BASE);

/**
 * El esquema de `visitas` TAL COMO ERA ANTES DE LA COOKIE.
 *
 * Está copiado acá a propósito y no se genera desde el código actual: es el
 * punto de partida que la migración tiene que saber manejar, y si se derivara
 * del DDL de hoy la prueba dejaría de probar la migración el día que el DDL
 * cambie. Es una foto histórica; no la actualices.
 */
const DDL_ANTERIOR = "
    CREATE TABLE visitas (
        id              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        creado_en       DATETIME        NOT NULL,
        dia             DATE            NOT NULL,
        ruta            VARCHAR(255)    NOT NULL,
        visitante_hash  CHAR(64)        NOT NULL,
        origen          VARCHAR(80)     NOT NULL DEFAULT 'directo',
        referrer        VARCHAR(255)    NULL,
        dispositivo     VARCHAR(16)     NOT NULL DEFAULT 'desconocido',
        navegador       VARCHAR(32)     NOT NULL DEFAULT 'Otro',
        sistema         VARCHAR(32)     NOT NULL DEFAULT 'Otro',
        pais_codigo     CHAR(2)         NULL,
        pais            VARCHAR(64)     NULL,
        es_bot          TINYINT(1)      NOT NULL DEFAULT 0,
        PRIMARY KEY (id),
        KEY idx_dia (dia, es_bot),
        KEY idx_ruta (ruta, dia),
        KEY idx_visitante (visitante_hash, dia),
        KEY idx_origen (origen, dia)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
";

/** Deja la base con el esquema anterior y `$cuantas` visitas sembradas. */
function preparar_base_anterior(PDO $db, int $cuantas): void
{
    $db->exec('DROP TABLE IF EXISTS visitas');
    $db->exec(DDL_ANTERIOR);

    $insertar = $db->prepare(
        'INSERT INTO visitas
            (creado_en, dia, ruta, visitante_hash, origen, referrer,
             dispositivo, navegador, sistema, pais_codigo, pais, es_bot)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );

    $rutas   = ['/', '/servicios', '/contacto'];
    $origenes = ['directo', 'instagram', 'google'];

    for ($i = 0; $i < $cuantas; $i++) {
        $dia = sprintf('2026-11-%02d', ($i % 28) + 1);

        $insertar->execute([
            $dia . ' 10:00:00',
            $dia,
            $rutas[$i % 3],
            hash('sha256', 'visitante-' . $i),
            $origenes[$i % 3],
            null,
            'escritorio',
            'Chrome',
            'Windows',
            'AR',
            'Argentina',
            $i % 10 === 0 ? 1 : 0,
        ]);
    }
}

/** Mapa nombre => fila de SHOW COLUMNS. */
function columnas(PDO $db): array
{
    $mapa = [];
    foreach ($db->query('SHOW COLUMNS FROM visitas')->fetchAll() as $fila) {
        $mapa[$fila['Field']] = $fila;
    }

    return $mapa;
}

function hay_indice(PDO $db, string $nombre): bool
{
    return count($db->query("SHOW INDEX FROM visitas WHERE Key_name = '$nombre'")->fetchAll()) > 0;
}

/** Huella de los datos, para comparar antes y después de migrar. */
function huella(PDO $db): array
{
    $fila = $db->query(
        'SELECT COUNT(*) AS filas,
                COALESCE(SUM(es_bot), 0) AS bots,
                COALESCE(MIN(dia), "") AS primero,
                COALESCE(MAX(dia), "") AS ultimo,
                COUNT(DISTINCT visitante_hash) AS visitantes,
                COALESCE(SUM(CRC32(CONCAT(ruta, origen, visitante_hash))), 0) AS suma
           FROM visitas'
    )->fetch();

    return array_map(static fn ($v) => (string) $v, $fila);
}

const SEMBRADAS = 250;

// =====================================================================
//  CAMINO 1 — docs/migracion-cookies.sql sobre datos preexistentes
// =====================================================================

preparar_base_anterior($db, SEMBRADAS);

$columnas_antes = columnas($db);
falso(isset($columnas_antes['cookie_id']), 'de entrada, la base anterior NO tiene cookie_id');
falso(isset($columnas_antes['consentimiento']), 'de entrada, la base anterior NO tiene consentimiento');
falso(hay_indice($db, 'idx_cookie'), 'de entrada, la base anterior NO tiene idx_cookie');

$huella_antes = huella($db);
igual((int) $huella_antes['filas'], SEMBRADAS, 'se sembraron las ' . SEMBRADAS . ' visitas');

correr_sql($db, __DIR__ . '/../docs/migracion-cookies.sql');

$columnas_despues = columnas($db);
cierto(isset($columnas_despues['cookie_id']), 'el .sql agrega cookie_id');
cierto(isset($columnas_despues['consentimiento']), 'el .sql agrega consentimiento');
cierto(hay_indice($db, 'idx_cookie'), 'el .sql agrega idx_cookie');

igual($columnas_despues['cookie_id']['Null'], 'YES', 'cookie_id admite NULL');
igual($columnas_despues['consentimiento']['Null'], 'YES', 'consentimiento admite NULL');
igual($columnas_despues['cookie_id']['Type'], 'char(32)', 'cookie_id es char(32)');

/**
 * LO QUE DE VERDAD IMPORTA: que no se haya perdido ni cambiado ningún dato.
 * La huella incluye cantidad de filas, bots, rango de fechas, visitantes
 * únicos y una suma de verificación del contenido.
 */
igual(huella($db), $huella_antes, 'LOS DATOS PREEXISTENTES NO CAMBIAN al migrar');

igual(
    (int) $db->query('SELECT COUNT(*) FROM visitas WHERE cookie_id IS NULL')->fetchColumn(),
    SEMBRADAS,
    'las filas anteriores quedan con cookie_id en NULL'
);
igual(
    (int) $db->query('SELECT COUNT(*) FROM visitas WHERE consentimiento IS NULL')->fetchColumn(),
    SEMBRADAS,
    'las filas anteriores quedan con consentimiento en NULL (= no respondio)'
);

// --- Idempotencia: correrla de nuevo no hace nada ---
$definicion_tras_migrar = (string) $db->query('SHOW CREATE TABLE visitas')->fetch()['Create Table'];

correr_sql($db, __DIR__ . '/../docs/migracion-cookies.sql');

igual(
    (string) $db->query('SHOW CREATE TABLE visitas')->fetch()['Create Table'],
    $definicion_tras_migrar,
    'el .sql de migracion corrido dos veces no cambia el esquema'
);
igual(huella($db), $huella_antes, 'el .sql de migracion corrido dos veces no toca los datos');

// =====================================================================
//  CAMINO 2 — migrar_columnas() de PHP sobre datos preexistentes
// =====================================================================

preparar_base_anterior($db, SEMBRADAS);
$huella_php = huella($db);

falso(isset(columnas($db)['cookie_id']), 'base anterior otra vez, sin cookie_id');

migrar_columnas($db);

$columnas_php = columnas($db);
cierto(isset($columnas_php['cookie_id']), 'migrar_columnas() agrega cookie_id');
cierto(isset($columnas_php['consentimiento']), 'migrar_columnas() agrega consentimiento');
cierto(hay_indice($db, 'idx_cookie'), 'migrar_columnas() agrega idx_cookie');
igual(huella($db), $huella_php, 'migrar_columnas() no toca los datos preexistentes');

// --- Idempotencia del camino de PHP ---
$definicion_php = (string) $db->query('SHOW CREATE TABLE visitas')->fetch()['Create Table'];
migrar_columnas($db);
igual(
    (string) $db->query('SHOW CREATE TABLE visitas')->fetch()['Create Table'],
    $definicion_php,
    'migrar_columnas() corrida dos veces no cambia el esquema'
);

// =====================================================================
//  Los dos caminos de migración dan el MISMO resultado
// =====================================================================

/**
 * Se comparan las dos definiciones normalizando el AUTO_INCREMENT, que
 * depende de cuántas filas se insertaron y no es parte del esquema.
 */
$normalizar = static fn (string $ddl): string =>
    trim((string) preg_replace('/\s*AUTO_INCREMENT=\d+/', '', $ddl));

igual(
    $normalizar($definicion_php),
    $normalizar($definicion_tras_migrar),
    'el .sql y migrar_columnas() dejan la tabla igual'
);

// =====================================================================
//  No-op sobre una base nueva, creada con el .sql que ya trae las columnas
// =====================================================================

$db->exec('DROP TABLE IF EXISTS visitas');
$db->exec('DROP TABLE IF EXISTS admin_usuarios');
$db->exec('DROP TABLE IF EXISTS admin_intentos');
$db->exec('DROP TABLE IF EXISTS geo_cache');

correr_sql($db, __DIR__ . '/../docs/crear-base-de-datos.sql');

$definicion_nueva = (string) $db->query('SHOW CREATE TABLE visitas')->fetch()['Create Table'];

correr_sql($db, __DIR__ . '/../docs/migracion-cookies.sql');
migrar_columnas($db);

igual(
    (string) $db->query('SHOW CREATE TABLE visitas')->fetch()['Create Table'],
    $definicion_nueva,
    'sobre una base nueva, migrar es un no-op por los dos caminos'
);

exit(resumen('Migracion de las columnas de la cookie'));
