<?php
/**
 * Pruebas de las funciones puras de la API: clasificación de origen, lectura
 * del user agent, detección de bots y validación de los campos de la cookie.
 *
 * No tocan la base de datos, así que corren sin tener MariaDB levantada:
 *
 *     php tests/unidad.php
 *
 * Sí necesitan `public/api/config.php`, porque `clasificar_origen` consulta
 * `dominios_propios` para decidir si una visita es navegación interna.
 */

declare(strict_types=1);

require __DIR__ . '/lib/afirmar.php';
cargar_api();

// =====================================================================
//  clasificar_origen
// =====================================================================

/**
 * CASOS DE REGRESIÓN, no hipótesis: estos fueron un defecto real.
 *
 * El mapa de orígenes buscaba subcadenas, y 'chatgpt.com' contiene 't.co',
 * así que se clasificaba como X (Twitter) — y con él CUALQUIER dominio
 * terminado en 't.com'. Es un error que no se nota mirando los totales,
 * porque el total sigue sumando bien: solo está mal repartido.
 */
$regresiones = [
    'https://chatgpt.com/'  => 'chatgpt',
    'https://client.com/'   => 'client.com',
    'https://market.com/'   => 'market.com',
    'https://product.com/'  => 'product.com',
];

$origenes = $regresiones + [
    // --- Sin referrer o referrer inservible ---
    ''                                   => 'directo',
    '   '                                => 'directo',
    'no-es-una-url'                      => 'directo',

    // --- Navegación interna ---
    'https://shinkastudio.dev/servicios' => 'interno',
    'https://www.shinkastudio.dev/'      => 'interno',
    'http://localhost:5173/'             => 'interno',
    'http://127.0.0.1:8000/'             => 'interno',

    // --- Correo. Van antes que el buscador a propósito: mail.google.com
    //     es subdominio de google.com, pero esa visita vino de un mail. ---
    'https://mail.google.com/mail/u/0/'  => 'email',
    'https://outlook.live.com/mail/0/'   => 'email',
    'https://outlook.office365.com/mail' => 'email',
    'https://mail.yahoo.com/d/folders/1' => 'email',
    'https://webmail.midominio.com.ar/'  => 'email',

    // --- Redes ---
    'https://www.instagram.com/'         => 'instagram',
    'https://instagram.com'              => 'instagram',
    'https://l.instagram.com/?u=algo'    => 'instagram',
    'https://api.whatsapp.com/send'      => 'whatsapp',
    'https://wa.me/5491100000000'        => 'whatsapp',
    'https://www.facebook.com/'          => 'facebook',
    'https://m.facebook.com/'            => 'facebook',
    'https://fb.me/abc'                  => 'facebook',
    'https://fb.watch/abc'               => 'facebook',
    'https://x.com/alguien'              => 'x',
    'https://twitter.com/alguien'        => 'x',
    'https://t.co/abcdef'                => 'x',
    'https://www.linkedin.com/feed/'     => 'linkedin',
    'https://lnkd.in/abc'                => 'linkedin',
    'https://www.youtube.com/watch?v=1'  => 'youtube',
    'https://youtu.be/abc'               => 'youtube',
    'https://www.tiktok.com/@alguien'    => 'tiktok',
    'https://www.reddit.com/r/argentina' => 'reddit',
    'https://github.com/alguien/repo'    => 'github',

    // --- Buscadores ---
    'https://www.bing.com/search?q=a'    => 'bing',
    'https://msn.com/'                   => 'bing',
    'https://duckduckgo.com/?q=a'        => 'duckduckgo',
    'https://www.ecosia.org/search'      => 'ecosia',
    'https://www.google.com/search?q=a'  => 'google',
    'https://www.google.com.ar/search'   => 'google',
    'https://google.es/'                 => 'google',
    'https://news.google.com/'           => 'google',
    'https://googleusercontent.com/x'    => 'google',
    'https://ar.search.yahoo.com/search' => 'yahoo',
    'https://search.yahoo.co.jp/'        => 'yahoo',

    // --- Asistentes. gemini.google.com tiene que ganarle al patrón de
    //     Google, que va último justamente por esto. ---
    'https://openai.com/'                => 'chatgpt',
    'https://claude.ai/chat/1'           => 'claude',
    'https://gemini.google.com/app'      => 'gemini',
    'https://www.perplexity.ai/search'   => 'perplexity',

    // --- Desconocido: se guarda el dominio, sin www ---
    'https://algun-blog.com.ar/nota'     => 'algun-blog.com.ar',
    'https://www.algun-blog.com.ar/n'    => 'algun-blog.com.ar',
];

foreach ($origenes as $referrer => $esperado) {
    $etiqueta = trim((string) $referrer) === '' ? '(vacio)' : $referrer;
    igual(clasificar_origen((string) $referrer), $esperado, "clasificar_origen($etiqueta)");
}

// =====================================================================
//  es_bot
// =====================================================================

$CHROME_WIN  = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
$SAFARI_IOS  = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
$FIREFOX_WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0';
$SAFARI_MAC  = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';

$bots = [
    // Un user agent vacío se trata como bot: ningún navegador real lo manda.
    ''                                                => true,
    '   '                                             => true,
    'Googlebot/2.1 (+http://www.google.com/bot.html)' => true,
    'curl/8.4.0'                                      => true,
    'Wget/1.21'                                       => true,
    'python-requests/2.31.0'                          => true,
    'axios/1.6.0'                                     => true,
    'facebookexternalhit/1.1'                         => true,
    'WhatsApp/2.2402.7'                               => true,
    'TelegramBot (like TwitterBot)'                   => true,
    'GPTBot/1.0'                                      => true,
    'ClaudeBot/1.0'                                   => true,
    'CCBot/2.0'                                       => true,
    'AhrefsBot/7.0'                                   => true,
    'HeadlessChrome/120.0.0.0'                        => true,
    'Chrome-Lighthouse'                               => true,
    'UptimeRobot/2.0'                                 => true,
    // Y los cuatro navegadores de verdad NO son bots.
    $CHROME_WIN                                       => false,
    $SAFARI_IOS                                       => false,
    $FIREFOX_WIN                                      => false,
    $SAFARI_MAC                                       => false,
];

foreach ($bots as $ua => $esperado) {
    $etiqueta = trim((string) $ua) === '' ? '(vacio)' : substr((string) $ua, 0, 42);
    igual(es_bot((string) $ua), $esperado, "es_bot($etiqueta)");
}

// =====================================================================
//  analizar_ua
// =====================================================================

$agentes = [
    'Chrome en Windows' => [$CHROME_WIN,
        ['dispositivo' => 'escritorio', 'navegador' => 'Chrome', 'sistema' => 'Windows']],

    'Edge en Windows' => ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0',
        ['dispositivo' => 'escritorio', 'navegador' => 'Edge', 'sistema' => 'Windows']],

    'Opera en Windows' => ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 OPR/106.0.0.0',
        ['dispositivo' => 'escritorio', 'navegador' => 'Opera', 'sistema' => 'Windows']],

    'Firefox en Windows' => [$FIREFOX_WIN,
        ['dispositivo' => 'escritorio', 'navegador' => 'Firefox', 'sistema' => 'Windows']],

    'Safari en macOS' => [$SAFARI_MAC,
        ['dispositivo' => 'escritorio', 'navegador' => 'Safari', 'sistema' => 'macOS']],

    'Safari en iPhone' => [$SAFARI_IOS,
        ['dispositivo' => 'movil', 'navegador' => 'Safari', 'sistema' => 'iOS']],

    // iPad es tablet aunque diga Safari igual que el iPhone.
    'Safari en iPad' => ['Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/604.1',
        ['dispositivo' => 'tablet', 'navegador' => 'Safari', 'sistema' => 'iOS']],

    // Android CON "Mobile" es teléfono...
    'Chrome en Android telefono' => ['Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
        ['dispositivo' => 'movil', 'navegador' => 'Chrome', 'sistema' => 'Android']],

    // ...y SIN "Mobile" es tablet. Es la única señal que manda Android.
    'Chrome en Android tablet' => ['Mozilla/5.0 (Linux; Android 13; SM-X200) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        ['dispositivo' => 'tablet', 'navegador' => 'Chrome', 'sistema' => 'Android']],

    // Samsung Browser dice "Chrome" también: tiene que ganar el más específico.
    'Samsung Browser' => ['Mozilla/5.0 (Linux; Android 13; SAMSUNG SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/23.0 Chrome/115.0.0.0 Mobile Safari/537.36',
        ['dispositivo' => 'movil', 'navegador' => 'Samsung', 'sistema' => 'Android']],

    'Chrome en Linux' => ['Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        ['dispositivo' => 'escritorio', 'navegador' => 'Chrome', 'sistema' => 'Linux']],

    'Chrome en ChromeOS' => ['Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        ['dispositivo' => 'escritorio', 'navegador' => 'Chrome', 'sistema' => 'ChromeOS']],

    'Internet Explorer 11' => ['Mozilla/5.0 (Windows NT 10.0; Trident/7.0; rv:11.0) like Gecko',
        ['dispositivo' => 'escritorio', 'navegador' => 'Explorer', 'sistema' => 'Windows']],

    'vacio' => ['',
        ['dispositivo' => 'desconocido', 'navegador' => 'Otro', 'sistema' => 'Otro']],
];

foreach ($agentes as $nombre => [$ua, $esperado]) {
    igual(analizar_ua($ua), $esperado, "analizar_ua($nombre)");
}

// =====================================================================
//  cookie_id_valido  —  el cliente puede mandar cualquier cosa
// =====================================================================

$ID = 'a1b2c3d4e5f60718293a4b5c6d7e8f90';   // 32 hexadecimales

igual(cookie_id_valido($ID), $ID, 'cookie_id_valido: 32 hex se acepta');
igual(cookie_id_valido(strtoupper($ID)), $ID, 'cookie_id_valido: se normaliza a minusculas');
igual(cookie_id_valido("  $ID  "), $ID, 'cookie_id_valido: se recortan los espacios');
igual(cookie_id_valido(substr($ID, 0, 31)), null, 'cookie_id_valido: 31 caracteres se rechaza');
igual(cookie_id_valido($ID . '0'), null, 'cookie_id_valido: 33 caracteres se rechaza');
igual(cookie_id_valido('z1b2c3d4e5f60718293a4b5c6d7e8f90'), null, 'cookie_id_valido: no hexadecimal se rechaza');
igual(cookie_id_valido(''), null, 'cookie_id_valido: vacio se rechaza');
igual(cookie_id_valido(null), null, 'cookie_id_valido: null se rechaza');
igual(cookie_id_valido(12345), null, 'cookie_id_valido: un numero se rechaza');
igual(cookie_id_valido([$ID]), null, 'cookie_id_valido: un array se rechaza');
// Un intento de inyección es, simplemente, no hexadecimal.
igual(cookie_id_valido("' OR 1=1 --"), null, 'cookie_id_valido: SQL se rechaza');

// =====================================================================
//  consentimiento_valido
// =====================================================================

igual(consentimiento_valido('otorgado'), 1, 'consentimiento_valido: otorgado -> 1');
igual(consentimiento_valido('rechazado'), 0, 'consentimiento_valido: rechazado -> 0');
igual(consentimiento_valido(null), null, 'consentimiento_valido: ausente -> null');
igual(consentimiento_valido(''), null, 'consentimiento_valido: vacio -> null');
igual(consentimiento_valido('OTORGADO'), null, 'consentimiento_valido: distingue mayusculas');
igual(consentimiento_valido('si'), null, 'consentimiento_valido: cualquier otra cosa -> null');
igual(consentimiento_valido(1), null, 'consentimiento_valido: un numero no es un si');
igual(consentimiento_valido(true), null, 'consentimiento_valido: true no es un si');

exit(resumen('Funciones puras de la API'));
