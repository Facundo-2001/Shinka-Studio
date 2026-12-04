# Arnés de pruebas

Pruebas del backend de analítica. PHP plano, sin dependencias ni framework:
se corren con `php` y nada más.

```bash
php tests/correr.php            # todo
php tests/correr.php --puras    # solo lo que no necesita base ni servidor
```

## Por qué está versionado

Existió una tanda de comprobaciones equivalente a esta que vivía en archivos
sueltos fuera del repositorio, en un directorio temporal, y **se perdió cuando
ese directorio se borró**. Reconstruirla costó más que escribirla la primera
vez, y en el medio hubo que redescubrir a mano cuáles eran los casos de
regresión que importaban.

Si agregás comprobaciones, agregalas acá y commiteálas.

## Qué hay

| Archivo | Qué protege | Necesita |
|---|---|---|
| `unidad.php` | Clasificación de origen, lectura del user agent, detección de bots, validación de los campos de la cookie | nada |
| `esquema.php` | Que el esquema escrito dos veces no pueda divergir | base |
| `migracion.php` | Que migrar una base con datos no pierda ni reinterprete nada | base |
| `consentimiento.php` | Las invariantes de `track.php` con el consentimiento en juego | base + servidor |
| `stats.php` | Que las métricas nuevas den los números correctos | base + servidor |

### `esquema.php` es la más importante

El esquema de la base está escrito **dos veces**: en
`docs/crear-base-de-datos.sql` (el que se pega en phpMyAdmin) y en
`crear_tablas()` de `public/api/lib/comun.php` (el que usa `api/instalar.php`).

Si alguien toca uno y se olvida del otro, una instalación nueva queda con un
esquema distinto del documentado, y el modo en que eso se manifiesta es el peor
posible: `track.php` falla al insertar y **falla en silencio**, porque está
escrito para no molestar nunca al visitante. El síntoma es "el panel no cuenta
nada", sin ningún error a la vista.

`esquema.php` crea las tablas por los dos caminos en dos bases separadas y
compara `SHOW CREATE TABLE`. Es la única comprobación del arnés que ataja ese
problema de forma permanente, en lugar de confiar en que alguien se acuerde.

### Casos de regresión, no hipótesis

Algunos casos están ahí porque **fueron defectos reales**. No los borres por
parecer arbitrarios:

- **`chatgpt.com` no debe clasificar como X (Twitter).** El mapa de orígenes
  buscaba subcadenas, y `'chatgpt.com'` contiene `'t.co'`. Con él caía
  *cualquier* dominio terminado en `t.com`: `client.com`, `market.com`,
  `product.com`. Es un error que no se nota mirando los totales, porque el
  total sigue sumando bien; solo está mal repartido.
- **`cookie_id` sin consentimiento otorgado no se guarda.** El identificador lo
  genera el navegador, así que un cliente modificado puede mandarlo sin haber
  aceptado nada. Si el servidor lo aceptara, la cookie existiría sin
  consentimiento y la promesa del banner sería falsa.
- **Rotar el `cookie_id` no evade el tope de abuso.** El tope de 40 registros
  por minuto cuenta por `visitante_hash`, que lo calcula el servidor. Atado al
  `cookie_id` se evadiría mandando un id nuevo en cada pedido, y la prueba hace
  exactamente eso para comprobarlo.

## Preparar el entorno

### 1. Base de datos

Las pruebas usan las credenciales de `public/api/config.php` (que no está
versionado) y **cuatro bases**. Tres son de usar y tirar: las pruebas borran y
recrean tablas ahí sin preguntar.

> **No apuntes `config.php` a producción para correr esto.** `consentimiento.php`
> y `stats.php` hacen `TRUNCATE TABLE visitas`.

Con la instancia local levantada (ver *Desarrollo local* en el README
principal), una sola vez:

```sql
CREATE DATABASE shinka_local CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE shinka_t_sql CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE shinka_t_php CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE shinka_t_mig CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER 'shinka'@'127.0.0.1' IDENTIFIED BY 'la-que-pusiste-en-config';
GRANT ALL PRIVILEGES ON shinka_local.* TO 'shinka'@'127.0.0.1';
GRANT ALL PRIVILEGES ON shinka_t_sql.* TO 'shinka'@'127.0.0.1';
GRANT ALL PRIVILEGES ON shinka_t_php.* TO 'shinka'@'127.0.0.1';
GRANT ALL PRIVILEGES ON shinka_t_mig.* TO 'shinka'@'127.0.0.1';
FLUSH PRIVILEGES;
```

**Poné el directorio de datos de MariaDB en una ruta fija**, no en una carpeta
temporal: así ya se perdió una base sembrada.

### 2. Servidor PHP

`consentimiento.php` y `stats.php` hacen pedidos HTTP de verdad, que es la
única forma de probar la frontera entre lo que manda el cliente y lo que el
servidor acepta:

```bash
php -S localhost:8000 -t public
```

También hace falta que `dominios_propios` en `config.php` incluya `localhost`
y `127.0.0.1`, o los chequeos de origen devuelven 403 y no se registra nada.

Si no está levantado, las dos pruebas salen con código **2** y lo dicen: es
"el entorno no está listo", no "el código está mal". `correr.php` las informa
distinto por ese motivo.

### Cuidado con la memoria

MariaDB, el PHP del 8000 y `npm run build` a la vez alcanzan para que el
sistema mate alguno de los procesos. Corré el build aparte.
