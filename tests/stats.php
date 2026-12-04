<?php
/**
 * Pruebas de las métricas nuevas de `stats.php`: consentimiento y visitantes
 * recurrentes.
 *
 * POR QUÉ CON DATOS SEMBRADOS A MANO Y NÚMEROS ESPERADOS ESCRITOS AL LADO:
 * estas dos métricas salen de consultas con subconsulta, `MAX()` sobre una
 * columna con NULL y un `COUNT(DISTINCT dia) > 1`. Son fáciles de escribir de
 * una forma que devuelve un número plausible y equivocado, y un número
 * plausible y equivocado en un panel no se nota nunca. Así que se siembra un
 * escenario chico donde la respuesta correcta se puede contar con los dedos.
 *
 * EL ESCENARIO
 *   visitante A — aceptó, cookie X, aparece en DOS días   -> recurrente
 *   visitante B — aceptó, cookie Y, aparece en UN día     -> identificado, no vuelve
 *   visitante C — rechazó, sin cookie
 *   visitante D — no respondió, sin cookie
 *   visitante E — bot, aceptó y con cookie                -> fuera de todo
 *
 * De donde se sigue, contando a mano:
 *   identificados    = 2   (las cookies X e Y; la del bot no cuenta)
 *   recurrentes      = 1   (solo X aparece en más de un día)
 *   tasa_recurrencia = 50,0 %
 *   otorgado         = 2   (A y B)
 *   rechazado        = 1   (C)
 *   sin_responder    = 1   (D)
 *   tasa_aceptacion  = 66,7 %   (2 de los 3 que respondieron, NO de los 4)
 *
 * Hacen falta el PHP local y MariaDB levantados, igual que tests/consentimiento.php:
 *
 *     php tests/stats.php
 */

declare(strict_types=1);

require __DIR__ . '/lib/afirmar.php';
cargar_api();

const BASE_URL = 'http://localhost:8000';
const USUARIO = 'prueba-arnes';
const CLAVE = 'clave-del-arnes-2026';

$db = pdo_prueba('shinka_local');

/** Galletero temporal para mantener la sesión del panel entre pedidos. */
$galletas = tempnam(sys_get_temp_dir(), 'shinka-sesion-');

function pedir(string $ruta, ?array $cuerpo = null): array
{
    global $galletas;

    $ch = curl_init(BASE_URL . $ruta);
    $opciones = [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_COOKIEJAR      => $galletas,
        CURLOPT_COOKIEFILE     => $galletas,
        CURLOPT_TIMEOUT        => 15,
    ];

    if ($cuerpo !== null) {
        $opciones[CURLOPT_POST]       = true;
        $opciones[CURLOPT_POSTFIELDS] = json_encode($cuerpo);
        $opciones[CURLOPT_HTTPHEADER] = ['Content-Type: application/json'];
    }

    curl_setopt_array($ch, $opciones);
    $respuesta = (string) curl_exec($ch);
    $codigo    = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $datos = json_decode($respuesta, true);

    return ['codigo' => $codigo, 'datos' => is_array($datos) ? $datos : []];
}

/** Siembra una visita con todo controlado. */
function visita(PDO $db, string $dia, string $hash, ?string $cookie, ?int $consentimiento, int $bot = 0): void
{
    $db->prepare(
        'INSERT INTO visitas
            (creado_en, dia, ruta, visitante_hash, cookie_id, consentimiento,
             origen, dispositivo, navegador, sistema, es_bot)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )->execute([
        $dia . ' 10:00:00',
        $dia,
        '/',
        $hash,
        $cookie,
        $consentimiento,
        'directo',
        'escritorio',
        'Chrome',
        'Windows',
        $bot,
    ]);
}

// =====================================================================
//  Usuario del panel: stats.php exige sesión
// =====================================================================

$db->prepare('DELETE FROM admin_usuarios WHERE usuario = ?')->execute([USUARIO]);
$db->prepare('INSERT INTO admin_usuarios (usuario, password_hash, creado_en) VALUES (?, ?, NOW())')
   ->execute([USUARIO, password_hash(CLAVE, PASSWORD_BCRYPT, ['cost' => COSTO_BCRYPT])]);

// Sin sesión, stats.php no contesta métricas. Se comprueba antes de entrar.
$sin_sesion = pedir('/api/stats.php?dias=30');
igual($sin_sesion['codigo'], 401, 'stats.php sin sesion responde 401');

$login = pedir('/api/login.php', ['usuario' => USUARIO, 'password' => CLAVE]);
igual($login['codigo'], 200, 'el login del arnes entra');
cierto($login['datos']['ok'] ?? false, 'el login devuelve ok');

// =====================================================================
//  El escenario
// =====================================================================

$db->exec('TRUNCATE TABLE visitas');

$hoy  = (new DateTimeImmutable('today'))->format('Y-m-d');
$ayer = (new DateTimeImmutable('today'))->modify('-1 day')->format('Y-m-d');

$COOKIE_A = str_repeat('a', 32);
$COOKIE_B = str_repeat('b', 32);
$COOKIE_BOT = str_repeat('c', 32);

// A: aceptó, dos días, tres páginas vistas. Es el único recurrente.
visita($db, $ayer, 'hash-A', $COOKIE_A, 1);
visita($db, $hoy,  'hash-A', $COOKIE_A, 1);
visita($db, $hoy,  'hash-A', $COOKIE_A, 1);

// B: aceptó, un solo día.
visita($db, $hoy, 'hash-B', $COOKIE_B, 1);

// C: rechazó.
visita($db, $hoy, 'hash-C', null, 0);

// D: no respondió.
visita($db, $hoy, 'hash-D', null, null);

// E: bot, con cookie y consentimiento. No tiene que entrar en ningún número.
visita($db, $hoy, 'hash-E', $COOKIE_BOT, 1, 1);

$respuesta = pedir('/api/stats.php?dias=30');
igual($respuesta['codigo'], 200, 'stats.php con sesion responde 200');

$cookie = $respuesta['datos']['cookie'] ?? null;
cierto(is_array($cookie), 'la respuesta trae el bloque cookie');

// =====================================================================
//  Los números, contra lo contado a mano
// =====================================================================

igual($cookie['identificados'], 2, 'identificados = 2 (el bot no cuenta)');
igual($cookie['recurrentes'], 1, 'recurrentes = 1 (solo A aparece en dos dias)');
igual($cookie['nuevos'], 1, 'nuevos = 1');
/**
 * Se castea a float a propósito. JSON no distingue 50 de 50.0, así que
 * `round(50.0, 1)` vuelve del endpoint como entero y comparar contra 50.0 con
 * === fallaría por el tipo y no por el valor. Lo que importa acá es el número.
 * Ojo: el casteo NO se usa donde se espera null, porque (float) null da 0.0 y
 * borraría justo la distincion entre "no hay dato" y "cero por ciento".
 */
igual((float) $cookie['tasa_recurrencia'], 50.0, 'tasa_recurrencia = 50,0 %');

igual($cookie['consentimiento']['otorgado'], 2, 'otorgado = 2 (A y B)');
igual($cookie['consentimiento']['rechazado'], 1, 'rechazado = 1 (C)');
igual($cookie['consentimiento']['sin_responder'], 1, 'sin_responder = 1 (D)');

/**
 * 66,7 y no 50: la tasa se calcula sobre quienes RESPONDIERON (3), no sobre
 * todos los visitantes (4). Con el total, la tasa bajaría sola cada vez que
 * sube el tráfico de gente que ignora el aviso, y parecería que empeoró el
 * consentimiento cuando lo único que pasó es que llegó más gente.
 */
igual((float) $cookie['consentimiento']['tasa_aceptacion'], 66.7, 'tasa_aceptacion = 66,7 % (sobre los que respondieron)');

// El bloque nuevo no puede haber alterado los de siempre.
igual($respuesta['datos']['resumen']['visitantes'], 4, 'los visitantes unicos siguen siendo 4 (sin el bot)');
igual($respuesta['datos']['resumen']['visitas'], 6, 'las visitas siguen siendo 6 (sin el bot)');
igual($respuesta['datos']['resumen']['bots'], 1, 'el bot se informa aparte');
igual($cookie['visitantes_totales'], 4, 'visitantes_totales coincide con el resumen');

// =====================================================================
//  Caso borde: nadie respondió nunca
// =====================================================================

$db->exec('TRUNCATE TABLE visitas');
visita($db, $hoy, 'hash-Z', null, null);

$vacio = pedir('/api/stats.php?dias=30')['datos']['cookie'];

igual($vacio['identificados'], 0, 'sin nadie identificado: identificados = 0');
igual($vacio['recurrentes'], 0, 'sin nadie identificado: recurrentes = 0');

/**
 * null y NO 0: "todavía nadie aceptó" no es "la tasa es cero por ciento".
 * El panel lo dice con palabras en lugar de mostrar un 0,0 % que se leería
 * como un dato malo cuando en realidad no hay dato.
 */
igual($vacio['tasa_recurrencia'], null, 'sin nadie identificado: tasa_recurrencia = null, no 0');
igual($vacio['consentimiento']['tasa_aceptacion'], null, 'sin nadie que responda: tasa_aceptacion = null, no 0');
igual($vacio['consentimiento']['sin_responder'], 1, 'el que no respondio se cuenta');

// =====================================================================
//  Base SIN MIGRAR: el panel tiene que decir exactamente qué falta
// =====================================================================

/**
 * Este mensaje es el único aviso que recibe quien subió el código nuevo a un
 * hosting cuya base se creó antes de las columnas de la cookie: `track.php`
 * falla en silencio por diseño, así que el único síntoma visible es que el
 * panel no cuenta nada. Si acá saliera el error genérico ("revisá config.php
 * o corré instalar.php"), mandaría a hacer dos cosas que no arreglan nada: la
 * conexión anda bien, y el instalador se autodesactiva en cuanto hay un
 * administrador, así que nunca va a correr la migración.
 *
 * Se tira el índice antes que la columna porque `idx_cookie` es
 * (cookie_id, dia): al revés quedaría un índice mutilado en vez del estado
 * anterior que se quiere reproducir.
 */
$db->exec('ALTER TABLE visitas DROP INDEX idx_cookie');
$db->exec('ALTER TABLE visitas DROP COLUMN cookie_id');

$sin_migrar = pedir('/api/stats.php?dias=30');

igual($sin_migrar['codigo'], 500, 'base sin migrar: responde 500');
igual(
    $sin_migrar['datos']['error'] ?? null,
    'falta_migracion',
    'base sin migrar: el codigo de error es falta_migracion, no el generico sin_base'
);
cierto(
    str_contains((string) ($sin_migrar['datos']['mensaje'] ?? ''), 'migracion-cookies.sql'),
    'el mensaje nombra el archivo que hay que correr'
);

// Y se repara por el camino de PHP, que deja la base como estaba.
migrar_columnas($db);

igual(
    pedir('/api/stats.php?dias=30')['codigo'],
    200,
    'tras migrar: el panel vuelve a responder 200'
);

// =====================================================================
//  Limpieza
// =====================================================================

$db->prepare('DELETE FROM admin_usuarios WHERE usuario = ?')->execute([USUARIO]);
@unlink($galletas);

exit(resumen('Metricas de cookie en stats.php'));
