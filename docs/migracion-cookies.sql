-- =====================================================================
--  MIGRACIÓN — COLUMNAS DE LA COOKIE OPCIONAL
--  Para una base de analítica QUE YA EXISTE Y TIENE DATOS.
-- =====================================================================
--
--  ¿NECESITÁS ESTE ARCHIVO?
--
--    - Base nueva, todavía sin crear  →  NO. Corré `crear-base-de-datos.sql`,
--      que ya crea las columnas nuevas. Este archivo sería un no-op.
--
--    - Base ya creada, con visitas registradas  →  SÍ. `CREATE TABLE IF NOT
--      EXISTS` saltea una tabla que ya existe, así que no le agrega columnas.
--      Sin esto, `track.php` falla al insertar — y falla EN SILENCIO, porque
--      está escrito para no molestar nunca al visitante. El síntoma sería
--      "el panel dejó de contar" sin ningún error a la vista.
--
--  QUÉ HACE
--    Le agrega a `visitas` dos columnas y un índice:
--      cookie_id       CHAR(32)   NULL  — identificador aleatorio de la cookie
--      consentimiento  TINYINT(1) NULL  — 1 aceptó / 0 rechazó / NULL no respondió
--      idx_cookie (cookie_id, dia)      — índice de la métrica de recurrentes
--
--    Las filas que ya existen quedan con las dos columnas en NULL, que es
--    exactamente "este visitante nunca respondió el banner". No se pierde ni
--    se reinterpreta ningún dato: las métricas anteriores siguen saliendo
--    del mismo `visitante_hash` de siempre y no cambian de valor.
--
--  CÓMO EJECUTARLO
--    hPanel → Bases de datos → phpMyAdmin → entrá a tu base
--    → pestaña "SQL" → pegá TODO este archivo → "Continuar"
--
--  SE PUEDE EJECUTAR VARIAS VECES. Cada paso pregunta primero a
--  INFORMATION_SCHEMA si ya está hecho, y si lo está no hace nada.
--
--  POR QUÉ ES TAN RETORCIDO Y NO UN SIMPLE `ADD COLUMN IF NOT EXISTS`:
--  esa sintaxis existe en MariaDB pero NO en MySQL 8, donde es un error de
--  sintaxis. Como el hosting puede estar corriendo cualquiera de los dos,
--  se usa la forma que funciona en ambos: armar el ALTER como texto y
--  ejecutarlo con PREPARE solo si hace falta.
-- =====================================================================


-- ---------------------------------------------------------------------
--  PASO 1 de 3 — columna cookie_id
-- ---------------------------------------------------------------------
SET @sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE visitas ADD COLUMN cookie_id CHAR(32) NULL AFTER visitante_hash',
        'DO 0'
    )
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME   = 'visitas'
      AND COLUMN_NAME  = 'cookie_id'
);
PREPARE paso FROM @sql;
EXECUTE paso;
DEALLOCATE PREPARE paso;


-- ---------------------------------------------------------------------
--  PASO 2 de 3 — columna consentimiento
-- ---------------------------------------------------------------------
SET @sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE visitas ADD COLUMN consentimiento TINYINT(1) NULL AFTER cookie_id',
        'DO 0'
    )
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME   = 'visitas'
      AND COLUMN_NAME  = 'consentimiento'
);
PREPARE paso FROM @sql;
EXECUTE paso;
DEALLOCATE PREPARE paso;


-- ---------------------------------------------------------------------
--  PASO 3 de 3 — índice idx_cookie
--  Sin él el panel funciona igual, pero la consulta de recurrentes se
--  vuelve lenta a medida que crece la tabla.
-- ---------------------------------------------------------------------
SET @sql = (
    SELECT IF(
        COUNT(*) = 0,
        'ALTER TABLE visitas ADD KEY idx_cookie (cookie_id, dia)',
        'DO 0'
    )
    FROM INFORMATION_SCHEMA.STATISTICS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME   = 'visitas'
      AND INDEX_NAME   = 'idx_cookie'
);
PREPARE paso FROM @sql;
EXECUTE paso;
DEALLOCATE PREPARE paso;


-- =====================================================================
--  COMPROBACIÓN
--  Tienen que aparecer `cookie_id` y `consentimiento`, las dos NULL,
--  y el índice `idx_cookie`.
-- =====================================================================
SHOW COLUMNS FROM visitas;
SHOW INDEX FROM visitas WHERE Key_name = 'idx_cookie';

--  Y que no se perdió ninguna visita (comparalo con lo que tenías antes):
SELECT COUNT(*) AS visitas_totales,
       SUM(cookie_id IS NULL)      AS sin_cookie,
       SUM(consentimiento IS NULL) AS sin_responder
  FROM visitas;
