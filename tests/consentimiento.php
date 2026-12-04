<?php
/**
 * Invariantes de `track.php` con el consentimiento ya en juego.
 *
 * Hace pedidos HTTP de verdad contra el PHP local y después mira la base: es
 * la única forma de comprobar lo que importa acá, porque lo que se prueba es
 * la frontera entre lo que manda el cliente y lo que el servidor acepta.
 *
 * LO QUE ESTAS PRUEBAS PROTEGEN
 *
 *   1. El conteo anónimo sigue funcionando sin consentimiento. Es la promesa
 *      central del diseño: rechazar no apaga la analítica.
 *   2. `cookie_id` NO se guarda sin un sí explícito, aunque el cliente lo
 *      mande. El identificador lo genera el navegador, así que el servidor no
 *      se fía de que respete su propia decisión.
 *   3. El tope de abuso sigue atado a `visitante_hash`, que calcula el
 *      servidor. Si se hubiera atado a `cookie_id`, se evadiría rotando el id
 *      en cada pedido — y esta prueba lo hace, justamente para comprobarlo.
 *   4. Los invariantes que ya tenía track: 204 siempre, 403 ante Origin ajeno,
 *      y /admin fuera del conteo.
 *
 * ANTES DE CORRER, hacen falta las dos cosas levantadas:
 *
 *     php -S localhost:8000 -t public
 *     (y MariaDB en el puerto de api/config.php)
 *
 *     php tests/consentimiento.php
 *
 * Usa la base de `api/config.php` y hace TRUNCATE de `visitas` entre casos,
 * así que apuntá a la base local de prueba, nunca a producción.
 */

declare(strict_types=1);

require __DIR__ . '/lib/afirmar.php';
cargar_api();

const BASE_URL = 'http://localhost:8000';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

$db = pdo_prueba('shinka_local');

/** Confirma que el servidor está arriba antes de interpretar cualquier fallo. */
function exigir_servidor(): void
{
    $ch = curl_init(BASE_URL . '/api/track.php');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 5,
        CURLOPT_NOBODY         => true,
    ]);
    curl_exec($ch);
    $error = curl_errno($ch);
    curl_close($ch);

    if ($error !== 0) {
        fwrite(STDERR, "No hay nada escuchando en " . BASE_URL . ".\n");
        fwrite(STDERR, "Levantá el servidor:  php -S localhost:8000 -t public\n");
        exit(2);
    }
}

/**
 * POST a track.php. Devuelve el código HTTP.
 * `$origin` null significa no mandar la cabecera, que es lo que hace un
 * navegador en un pedido del mismo origen.
 */
function track(array $cuerpo, ?string $origin = null, string $ua = UA): int
{
    $cabeceras = ['Content-Type: application/json'];
    if ($origin !== null) {
        $cabeceras[] = 'Origin: ' . $origin;
    }

    $ch = curl_init(BASE_URL . '/api/track.php');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($cuerpo),
        CURLOPT_HTTPHEADER     => $cabeceras,
        CURLOPT_USERAGENT      => $ua,
        CURLOPT_TIMEOUT        => 10,
    ]);
    curl_exec($ch);
    $codigo = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return $codigo;
}

function get_track(): int
{
    $ch = curl_init(BASE_URL . '/api/track.php');
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_USERAGENT      => UA,
        CURLOPT_TIMEOUT        => 10,
    ]);
    curl_exec($ch);
    $codigo = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return $codigo;
}

function limpiar(PDO $db): void
{
    $db->exec('TRUNCATE TABLE visitas');
}

/** La última fila registrada, o null si no hay ninguna. */
function ultima(PDO $db): ?array
{
    $fila = $db->query(
        'SELECT ruta, cookie_id, consentimiento, origen, es_bot
           FROM visitas ORDER BY id DESC LIMIT 1'
    )->fetch();

    return $fila === false ? null : $fila;
}

function cuantas(PDO $db): int
{
    return (int) $db->query('SELECT COUNT(*) FROM visitas')->fetchColumn();
}

exigir_servidor();

const ID_VALIDO = 'a1b2c3d4e5f60718293a4b5c6d7e8f90';

// =====================================================================
//  1. Sin responder el banner: se cuenta igual, sin cookie
// =====================================================================

limpiar($db);
igual(track(['ruta' => '/servicios']), 204, 'sin consentimiento: responde 204');
igual(cuantas($db), 1, 'SIN CONSENTIMIENTO LA VISITA SE CUENTA (conteo anonimo)');

$fila = ultima($db);
igual($fila['ruta'], '/servicios', 'sin consentimiento: se guarda la ruta');
igual($fila['cookie_id'], null, 'sin consentimiento: cookie_id queda NULL');
igual($fila['consentimiento'], null, 'sin consentimiento: consentimiento queda NULL');

// =====================================================================
//  2. Rechazado: se cuenta igual, sin cookie, y queda registrado el no
// =====================================================================

limpiar($db);
igual(track(['ruta' => '/', 'consentimiento' => 'rechazado']), 204, 'rechazado: responde 204');
igual(cuantas($db), 1, 'RECHAZAR NO APAGA LA ANALITICA: la visita se cuenta');

$fila = ultima($db);
igual($fila['cookie_id'], null, 'rechazado: cookie_id queda NULL');
igual((int) $fila['consentimiento'], 0, 'rechazado: se guarda el 0');

// =====================================================================
//  3. Otorgado con un id válido: ahí sí se guarda
// =====================================================================

limpiar($db);
igual(
    track(['ruta' => '/', 'consentimiento' => 'otorgado', 'cookie_id' => ID_VALIDO]),
    204,
    'otorgado: responde 204'
);

$fila = ultima($db);
igual($fila['cookie_id'], ID_VALIDO, 'otorgado: se guarda el cookie_id');
igual((int) $fila['consentimiento'], 1, 'otorgado: se guarda el 1');

// =====================================================================
//  4. EL CASO DE SEGURIDAD: id sin consentimiento NO se guarda
// =====================================================================

/**
 * Un cliente modificado puede mandar un identificador persistente sin haber
 * aceptado nada. El servidor tiene que descartarlo: si no, la cookie existiría
 * sin consentimiento y la promesa del banner sería falsa.
 */
limpiar($db);
track(['ruta' => '/', 'cookie_id' => ID_VALIDO]);
igual(ultima($db)['cookie_id'], null, 'ID SIN CONSENTIMIENTO: se descarta');
igual(cuantas($db), 1, 'id sin consentimiento: la visita se cuenta igual');

limpiar($db);
track(['ruta' => '/', 'consentimiento' => 'rechazado', 'cookie_id' => ID_VALIDO]);
igual(ultima($db)['cookie_id'], null, 'ID CON RECHAZO EXPLICITO: se descarta');

limpiar($db);
track(['ruta' => '/', 'consentimiento' => 'cualquier-cosa', 'cookie_id' => ID_VALIDO]);
igual(ultima($db)['cookie_id'], null, 'id con consentimiento invalido: se descarta');
igual(ultima($db)['consentimiento'], null, 'consentimiento invalido se guarda como NULL');

// =====================================================================
//  5. Identificadores inválidos: se descartan sin perder la visita
// =====================================================================

$invalidos = [
    'corto'            => 'abc123',
    'no hexadecimal'   => 'z1b2c3d4e5f60718293a4b5c6d7e8f90',
    'demasiado largo'  => ID_VALIDO . '00',
    'un numero'        => 12345,
    'un array'         => [ID_VALIDO],
    'intento de SQL'   => "' OR 1=1 --",
];

foreach ($invalidos as $nombre => $valor) {
    limpiar($db);
    igual(
        track(['ruta' => '/', 'consentimiento' => 'otorgado', 'cookie_id' => $valor]),
        204,
        "cookie_id invalido ($nombre): responde 204"
    );
    igual(cuantas($db), 1, "cookie_id invalido ($nombre): la visita se cuenta igual");
    igual(ultima($db)['cookie_id'], null, "cookie_id invalido ($nombre): no se guarda");
}

// Y en mayúsculas sí vale: se normaliza.
limpiar($db);
track(['ruta' => '/', 'consentimiento' => 'otorgado', 'cookie_id' => strtoupper(ID_VALIDO)]);
igual(ultima($db)['cookie_id'], ID_VALIDO, 'cookie_id en mayusculas: se normaliza y se guarda');

// =====================================================================
//  6. Invariantes que ya tenía track.php y no deben haberse roto
// =====================================================================

limpiar($db);
igual(track(['ruta' => '/'], 'https://otro-dominio.com'), 403, 'Origin ajeno: 403');
igual(cuantas($db), 0, 'Origin ajeno: no se registra nada');

limpiar($db);
igual(track(['ruta' => '/'], 'http://localhost:8000'), 204, 'Origin propio: 204');
igual(cuantas($db), 1, 'Origin propio: se registra');

limpiar($db);
igual(get_track(), 204, 'GET: responde 204 y no un error al visitante');
igual(cuantas($db), 0, 'GET: no registra nada');

limpiar($db);
igual(track(['ruta' => '']), 204, 'ruta vacia: 204');
igual(cuantas($db), 0, 'ruta vacia: no registra nada');

limpiar($db);
track(['ruta' => '/admin', 'consentimiento' => 'otorgado', 'cookie_id' => ID_VALIDO]);
track(['ruta' => '/admin/metricas']);
igual(cuantas($db), 0, 'el panel no se cuenta a si mismo, ni con cookie');

// =====================================================================
//  7. EL TOPE DE ABUSO: rotar el cookie_id no lo evade
// =====================================================================

/**
 * 50 pedidos seguidos desde el mismo navegador, cada uno con un cookie_id
 * DISTINTO y con el consentimiento otorgado. Si el tope contara por
 * `cookie_id` (que lo elige el cliente), los 50 entrarían. Tiene que contar
 * por `visitante_hash`, que lo calcula el servidor con IP + user agent + día,
 * y cortar en 40.
 */
limpiar($db);

for ($i = 0; $i < 50; $i++) {
    track([
        'ruta'           => '/',
        'consentimiento' => 'otorgado',
        // Un identificador nuevo en cada pedido: el intento de evasión.
        'cookie_id'      => str_pad(dechex($i), 32, '0', STR_PAD_LEFT),
    ]);
}

igual(cuantas($db), 40, 'ROTAR EL COOKIE_ID NO EVADE EL TOPE: 50 pedidos -> 40 filas');

igual(
    (int) $db->query('SELECT COUNT(DISTINCT cookie_id) FROM visitas')->fetchColumn(),
    40,
    'los 40 guardados conservan cada uno su cookie_id'
);

exit(resumen('Consentimiento e invariantes de track.php'));
