<?php
/**
 * El esquema de la base está escrito DOS VECES, y esta prueba existe para que
 * eso no pueda divergir en silencio.
 *
 *   1. `docs/crear-base-de-datos.sql`  — el que se pega en phpMyAdmin.
 *   2. `crear_tablas()` en comun.php   — el que usa `api/instalar.php`.
 *
 * Si alguien toca uno y se olvida del otro, una instalación nueva queda con un
 * esquema distinto del documentado. El modo en que eso se manifiesta es el peor
 * posible: `track.php` falla al insertar y falla EN SILENCIO (está escrito para
 * no molestar nunca al visitante), así que el síntoma es "el panel no cuenta
 * nada" sin ningún error a la vista.
 *
 * La prueba crea las tablas por los dos caminos, en dos bases separadas, y
 * compara `SHOW CREATE TABLE` de cada una. Es la única comprobación de todo el
 * arnés que ataja el problema de forma permanente, en lugar de confiar en que
 * alguien se acuerde de tocar los dos archivos.
 *
 * ADEMÁS comprueba idempotencia: los dos caminos se corren dos veces, con datos
 * sembrados en el medio, y ni el esquema ni las filas tienen que cambiar.
 *
 * Necesita MariaDB/MySQL levantada y dos bases vacías dedicadas:
 *
 *     php tests/esquema.php
 *
 * Ver tests/README.md para crearlas.
 */

declare(strict_types=1);

require __DIR__ . '/lib/afirmar.php';
cargar_api();

const BASE_SQL = 'shinka_t_sql';
const BASE_PHP = 'shinka_t_php';

const TABLAS = ['visitas', 'admin_usuarios', 'admin_intentos', 'geo_cache'];

$sql = pdo_prueba(BASE_SQL);
$php = pdo_prueba(BASE_PHP);

/** Deja la base sin ninguna de las tablas de analítica. */
function vaciar(PDO $db): void
{
    $db->exec('SET FOREIGN_KEY_CHECKS = 0');
    foreach (TABLAS as $tabla) {
        $db->exec("DROP TABLE IF EXISTS $tabla");
    }
    $db->exec('SET FOREIGN_KEY_CHECKS = 1');
}

/**
 * Definición de la tabla tal como la guardó el motor.
 *
 * Se le quita `AUTO_INCREMENT=N`, que cambia según cuántas filas se insertaron
 * y no es parte del esquema: sin esto, sembrar datos haría fallar la
 * comparación por un motivo que no le importa a nadie.
 */
function definicion(PDO $db, string $tabla): string
{
    $fila = $db->query("SHOW CREATE TABLE $tabla")->fetch();
    $ddl  = (string) ($fila['Create Table'] ?? '');

    return trim((string) preg_replace('/\s*AUTO_INCREMENT=\d+/', '', $ddl));
}

/** Una visita de prueba, para que la segunda corrida tenga datos que perder. */
function sembrar(PDO $db, string $dia, ?string $cookie, ?int $consentimiento): void
{
    $db->prepare(
        'INSERT INTO visitas
            (creado_en, dia, ruta, visitante_hash, cookie_id, consentimiento,
             origen, dispositivo, navegador, sistema, es_bot)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)'
    )->execute([
        $dia . ' 12:00:00',
        $dia,
        '/',
        str_repeat('a', 64),
        $cookie,
        $consentimiento,
        'directo',
        'escritorio',
        'Chrome',
        'Windows',
    ]);
}

// =====================================================================
//  Primera creación por los dos caminos
// =====================================================================

vaciar($sql);
vaciar($php);

correr_sql($sql, __DIR__ . '/../docs/crear-base-de-datos.sql');
crear_tablas($php);

foreach (TABLAS as $tabla) {
    $existe_sql = $sql->query("SHOW TABLES LIKE '$tabla'")->fetch();
    $existe_php = $php->query("SHOW TABLES LIKE '$tabla'")->fetch();

    cierto($existe_sql !== false, "el .sql crea la tabla $tabla");
    cierto($existe_php !== false, "crear_tablas() crea la tabla $tabla");
}

// =====================================================================
//  LA COMPARACIÓN: los dos caminos tienen que dar lo mismo
// =====================================================================

foreach (TABLAS as $tabla) {
    igual(
        definicion($php, $tabla),
        definicion($sql, $tabla),
        "MISMO ESQUEMA en $tabla por los dos caminos"
        . "\n          (si esto falla, se tocó uno de los dos y no el otro:"
        . "\n           docs/crear-base-de-datos.sql y crear_tablas() en comun.php)"
    );
}

// =====================================================================
//  Las columnas de la cookie tienen que estar por los dos caminos
// =====================================================================

foreach ([BASE_SQL => $sql, BASE_PHP => $php] as $nombre => $db) {
    $columnas = [];
    foreach ($db->query('SHOW COLUMNS FROM visitas')->fetchAll() as $fila) {
        $columnas[$fila['Field']] = $fila;
    }

    cierto(isset($columnas['cookie_id']), "$nombre: visitas tiene cookie_id");
    cierto(isset($columnas['consentimiento']), "$nombre: visitas tiene consentimiento");

    // Tienen que admitir NULL: NULL es "no respondió", y es el estado normal.
    igual($columnas['cookie_id']['Null'] ?? null, 'YES', "$nombre: cookie_id admite NULL");
    igual($columnas['consentimiento']['Null'] ?? null, 'YES', "$nombre: consentimiento admite NULL");

    // Y el índice de la métrica de recurrentes.
    $indice = $db->query("SHOW INDEX FROM visitas WHERE Key_name = 'idx_cookie'")->fetchAll();
    cierto(count($indice) === 2, "$nombre: idx_cookie indexa (cookie_id, dia)");
}

// =====================================================================
//  Idempotencia CON DATOS: correr de nuevo no cambia nada ni borra nada
// =====================================================================

$antes_sql = definicion($sql, 'visitas');
$antes_php = definicion($php, 'visitas');

sembrar($sql, '2026-12-01', null, null);
sembrar($sql, '2026-12-02', str_repeat('b', 32), 1);
sembrar($php, '2026-12-01', null, 0);

// Segunda corrida, con las tablas ya creadas y con filas adentro.
correr_sql($sql, __DIR__ . '/../docs/crear-base-de-datos.sql');
crear_tablas($php);

igual(definicion($sql, 'visitas'), $antes_sql, 'el .sql corrido dos veces no cambia el esquema');
igual(definicion($php, 'visitas'), $antes_php, 'crear_tablas() corrida dos veces no cambia el esquema');

igual(
    (int) $sql->query('SELECT COUNT(*) FROM visitas')->fetchColumn(),
    2,
    'el .sql corrido dos veces no borra las filas sembradas'
);
igual(
    (int) $php->query('SELECT COUNT(*) FROM visitas')->fetchColumn(),
    1,
    'crear_tablas() corrida dos veces no borra las filas sembradas'
);

// Y los valores sembrados siguen siendo los mismos, no solo la cantidad.
$fila = $sql->query(
    "SELECT cookie_id, consentimiento FROM visitas WHERE dia = '2026-12-02'"
)->fetch();

igual($fila['cookie_id'], str_repeat('b', 32), 'el cookie_id sembrado sobrevive');
igual((int) $fila['consentimiento'], 1, 'el consentimiento sembrado sobrevive');

exit(resumen('Esquema: .sql contra crear_tablas()'));
