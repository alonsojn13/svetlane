# Manual práctico de SQL y diseño seguro con MySQL

Este documento resume las palabras clave, tipos de datos, restricciones, relaciones, migraciones y consultas que más utilizarás al construir la base de datos de tu aplicación con MySQL.

Los ejemplos están pensados para tablas relacionadas con usuarios y publicaciones.

> Nota: la sintaxis utiliza MySQL 8. Usa siempre consultas parametrizadas desde Spring Boot; no concatenes valores recibidos del usuario dentro de SQL.

## 1. Crear una tabla correctamente

Ejemplo base:

```sql
CREATE TABLE users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT pk_users PRIMARY KEY (id),
    CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;
```

### Palabras clave y elementos principales

| Elemento            | Qué hace                                              | Recomendación                                                                       |
| ------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `CREATE TABLE`    | Crea una tabla nueva.                                  | Ejecutarlo mediante una migración versionada.                                       |
| `users`           | Nombre de la tabla.                                    | Usa nombres consistentes, normalmente en plural o singular, pero no mezcles estilos. |
| `id`              | Nombre de la columna.                                  | Usa una clave primaria estable y no reutilizable.                                    |
| `BIGINT`          | Entero de 64 bits.                                     | Adecuado para identificadores con crecimiento considerable.                          |
| `UNSIGNED`        | Impide valores negativos.                              | Útil para IDs y cantidades que nunca deben ser negativas.                           |
| `NOT NULL`        | Obliga a que exista un valor.                          | Úsalo cuando el dato sea obligatorio.                                               |
| `AUTO_INCREMENT`  | Genera automáticamente el siguiente número.          | Úsalo normalmente en claves primarias numéricas.                                   |
| `PRIMARY KEY`     | Identifica de forma única cada fila.                  | Una tabla solo tiene una clave primaria.                                             |
| `CONSTRAINT`      | Da nombre a una restricción.                          | Nombrarlas facilita leer errores y crear migraciones posteriores.                    |
| `UNIQUE`          | Impide valores duplicados.                             | Úsalo para email, username u otros identificadores únicos.                         |
| `DEFAULT`         | Define un valor automático si no se proporciona otro. | Útil para fechas, estados y valores iniciales.                                      |
| `ENGINE = InnoDB` | Motor transaccional de MySQL.                          | Preferible para claves foráneas y transacciones.                                    |
| `CHARACTER SET`   | Define cómo se almacenan los caracteres.              | Usa `utf8mb4`, no `utf8` antiguo.                                                |
| `COLLATE`         | Define reglas de comparación y ordenación.           | Elige una colación coherente para toda la aplicación.                              |

`PRIMARY KEY` es la forma correcta de escribirlo; `PRIMARY_KEY` no es una palabra clave SQL de MySQL.

## 2. Tipos de datos importantes

### Números

| Tipo                   | Uso                                                                |
| ---------------------- | ------------------------------------------------------------------ |
| `TINYINT`            | Valores muy pequeños; también estados booleanos (`0` y `1`). |
| `INT`                | Enteros habituales.                                                |
| `BIGINT`             | IDs o contadores grandes.                                          |
| `DECIMAL(10,2)`      | Dinero y valores exactos. No uses `FLOAT` para importes.         |
| `FLOAT` / `DOUBLE` | Valores aproximados, cálculos científicos o métricas.           |

Para IDs, una elección habitual es:

```sql
id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT
```

### Texto

| Tipo           | Uso                                                                                                 |
| -------------- | --------------------------------------------------------------------------------------------------- |
| `CHAR(n)`    | Texto de longitud fija. Útil para códigos muy uniformes.                                          |
| `VARCHAR(n)` | Texto de longitud variable con límite. Ideal para nombres, emails y títulos.                      |
| `TEXT`       | Texto más largo. Úsalo para descripciones o contenido extenso.                                    |
| `JSON`       | Datos estructurados variables. No lo uses para sustituir un diseño relacional normal.              |
| `ENUM`       | Lista cerrada de valores. Puede ser útil, aunque un catálogo o `CHECK` suele ser más flexible. |

`VARCHAR(150)` no reserva necesariamente 150 caracteres completos para cada fila; define el máximo permitido. El tamaño exacto debe responder al dominio del dato, no ser arbitrariamente enorme.

### Fechas y horas

| Tipo          | Uso                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------- |
| `DATE`      | Solo fecha.                                                                              |
| `TIME`      | Solo hora.                                                                               |
| `DATETIME`  | Fecha y hora sin conversión de zona horaria.                                            |
| `TIMESTAMP` | Fecha y hora con comportamiento útil para valores automáticos y rangos más limitados. |

Para aplicaciones distribuidas, guarda las fechas en UTC y conviértelas a la zona horaria del usuario al mostrarlas.

## 3. Claves y restricciones

### Clave primaria

```sql
CONSTRAINT pk_users PRIMARY KEY (id)
```

Garantiza que:

- Cada fila tiene un identificador.
- No puede haber dos filas con el mismo identificador.
- La columna no puede ser `NULL`.

### Clave única

```sql
CONSTRAINT uq_users_email UNIQUE (email)
```

Evita dos usuarios con el mismo email. La validación en Java es útil para dar un mensaje amigable, pero la restricción de la base de datos es la protección definitiva frente a concurrencia.

### `CHECK`

```sql
age TINYINT UNSIGNED NOT NULL,
CONSTRAINT chk_users_age CHECK (age >= 13)
```

Verifica una condición al insertar o actualizar. No sustituyas las validaciones de la aplicación, pero usa restricciones para proteger la integridad de los datos.

### `DEFAULT`

```sql
status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
```

Si no se especifica `status`, la base de datos usará `ACTIVE`.

## 4. Relaciones entre tablas

La forma habitual de relacionar un post con su usuario es guardar una clave foránea en `posts`:

```sql
CREATE TABLE posts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NULL,
    photo_url VARCHAR(500) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT pk_posts PRIMARY KEY (id),
    CONSTRAINT fk_posts_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    INDEX idx_posts_user_id (user_id),
    INDEX idx_posts_created_at (created_at)
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;
```

### Elementos de una clave foránea

| Elemento                  | Qué hace                                                                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------ |
| `FOREIGN KEY (user_id)` | Declara la columna que apunta a otra tabla.                                                      |
| `REFERENCES users (id)` | Indica la tabla y columna referenciada.                                                          |
| `ON DELETE RESTRICT`    | Impide borrar un usuario si tiene posts relacionados.                                            |
| `ON DELETE CASCADE`     | Borra automáticamente los posts al borrar el usuario. Úsalo solo cuando sea realmente deseado. |
| `ON DELETE SET NULL`    | Pone la referencia en `NULL`; la columna debe permitir `NULL`.                               |
| `ON UPDATE CASCADE`     | Propaga cambios de la clave referenciada.                                                        |
| `INDEX`                 | Acelera búsquedas, joins y filtros sobre la columna.                                            |

### Tipos de relaciones

#### Uno a muchos

Un usuario puede tener muchos posts; cada post pertenece a un usuario:

```text
users 1 ──────── N posts
```

Se representa poniendo `user_id` en `posts`.

#### Uno a uno

Un usuario tiene un perfil adicional:

```sql
CREATE TABLE user_profiles (
    user_id BIGINT UNSIGNED NOT NULL,
    biography VARCHAR(500),
    CONSTRAINT pk_user_profiles PRIMARY KEY (user_id),
    CONSTRAINT fk_user_profiles_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE CASCADE
);
```

La misma columna es clave primaria y clave foránea, por lo que cada usuario solo puede tener un perfil.

#### Muchos a muchos

Un post puede tener muchas etiquetas y una etiqueta puede pertenecer a muchos posts. Se crea una tabla intermedia:

```sql
CREATE TABLE tags (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    CONSTRAINT pk_tags PRIMARY KEY (id),
    CONSTRAINT uq_tags_name UNIQUE (name)
);

CREATE TABLE post_tags (
    post_id BIGINT UNSIGNED NOT NULL,
    tag_id BIGINT UNSIGNED NOT NULL,

    CONSTRAINT pk_post_tags PRIMARY KEY (post_id, tag_id),
    CONSTRAINT fk_post_tags_post
        FOREIGN KEY (post_id) REFERENCES posts (id)
        ON DELETE CASCADE,
    CONSTRAINT fk_post_tags_tag
        FOREIGN KEY (tag_id) REFERENCES tags (id)
        ON DELETE CASCADE
);
```

La clave primaria compuesta evita repetir la misma pareja `post_id` + `tag_id`.

## 5. `JOIN`: consultar datos relacionados

### `INNER JOIN`

Devuelve únicamente filas con coincidencia en ambas tablas:

```sql
SELECT
    p.id,
    p.title,
    u.id AS author_id,
    u.name AS author_name,
    u.email AS author_email
FROM posts p
INNER JOIN users u ON u.id = p.user_id;
```

Si un post tuviera un usuario inexistente, no aparecería. Con una clave foránea bien definida, esa situación no debería ocurrir.

### `LEFT JOIN`

Devuelve todas las filas de la tabla izquierda, aunque no exista coincidencia:

```sql
SELECT
    u.id,
    u.name,
    p.id AS post_id,
    p.title
FROM users u
LEFT JOIN posts p ON p.user_id = u.id;
```

Esto incluye usuarios que todavía no tienen posts; las columnas de `posts` aparecerán como `NULL`.

### `RIGHT JOIN`

Es el equivalente de `LEFT JOIN` invirtiendo el orden de las tablas. Normalmente se prefiere reescribirlo como `LEFT JOIN` porque suele ser más legible.

### `CROSS JOIN`

Genera todas las combinaciones posibles entre dos tablas. Puede producir muchísimas filas; úsalo solo de forma intencionada.

### Filtrar, ordenar y paginar

```sql
SELECT p.id, p.title, p.created_at
FROM posts p
WHERE p.user_id = ?
  AND p.created_at >= ?
ORDER BY p.created_at DESC
LIMIT ? OFFSET ?;
```

Los signos `?` representan parámetros que debe enviar el driver JDBC. No los sustituyas concatenando texto.

## 6. Agrupaciones y funciones frecuentes

```sql
SELECT
    u.id,
    u.name,
    COUNT(p.id) AS total_posts
FROM users u
LEFT JOIN posts p ON p.user_id = u.id
GROUP BY u.id, u.name
HAVING COUNT(p.id) > 0
ORDER BY total_posts DESC;
```

| Elemento              | Qué hace                                      |
| --------------------- | ---------------------------------------------- |
| `COUNT()`           | Cuenta filas o valores no nulos.               |
| `SUM()`             | Suma valores.                                  |
| `AVG()`             | Calcula el promedio.                           |
| `MIN()` / `MAX()` | Obtienen el menor o mayor valor.               |
| `GROUP BY`          | Agrupa filas para aplicar funciones agregadas. |
| `HAVING`            | Filtra después de agrupar.                    |
| `WHERE`             | Filtra antes de agrupar.                       |
| `AS`                | Define un alias para una tabla o columna.      |
| `ORDER BY`          | Ordena el resultado.                           |
| `LIMIT`             | Limita el número de filas.                    |
| `OFFSET`            | Salta un número de filas.                     |

## 7. Insertar, actualizar y borrar

### `INSERT`

```sql
INSERT INTO users (name, email, password_hash)
VALUES (?, ?, ?);
```

### `UPDATE`

```sql
UPDATE users
SET name = ?, updated_at = CURRENT_TIMESTAMP
WHERE id = ?;
```

Nunca ejecutes un `UPDATE` sin revisar su `WHERE`, porque podrías modificar todas las filas.

### `DELETE`

```sql
DELETE FROM posts
WHERE id = ?;
```

También revisa siempre el `WHERE` de un `DELETE`. Para contenido de usuarios suele ser conveniente valorar borrado lógico:

```sql
deleted_at TIMESTAMP NULL
```

En lugar de eliminar, marcas la fila y consultas únicamente aquellas con `deleted_at IS NULL`.

## 8. Transacciones

Una transacción agrupa varias operaciones para que se ejecuten todas o ninguna.

```sql
START TRANSACTION;

INSERT INTO posts (user_id, title, description)
VALUES (?, ?, ?);

-- Otras operaciones relacionadas...

COMMIT;
```

Si algo falla:

```sql
ROLLBACK;
```

En Spring Boot, normalmente se gestiona con:

```java
@Transactional
public void createPost(...) {
    // Todas las operaciones forman una unidad atómica.
}
```

## 9. Migraciones

Una migración es un cambio versionado de la estructura de la base de datos. Con Flyway puedes usar, por ejemplo:

```text
src/main/resources/db/migration/
├── V1__create_users_table.sql
├── V2__create_posts_table.sql
└── V3__add_status_to_posts.sql
```

Ejemplo `V1__create_users_table.sql`:

```sql
CREATE TABLE users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_users PRIMARY KEY (id),
    CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE = InnoDB;
```

Reglas importantes:

1. No edites una migración que ya se ejecutó en otro entorno.
2. Crea una nueva migración para cada cambio posterior.
3. Mantén los nombres y el orden de las versiones claros.
4. Prueba las migraciones sobre una base de datos vacía y sobre una base de datos existente.
5. Los cambios de datos importantes deben poder revertirse o tener un plan de recuperación.

## 10. Diseño seguro y resistente a errores

### Contraseñas

Nunca guardes contraseñas en texto plano, aunque la columna se llame `password`.

Guarda un hash generado por un algoritmo adecuado, por ejemplo BCrypt o Argon2:

```sql
password_hash VARCHAR(255) NOT NULL
```

Desde Spring Security, usa un `PasswordEncoder`. Nunca intentes cifrar y descifrar contraseñas para compararlas; debes comparar el texto introducido contra el hash.

### Inyección SQL

Incorrecto:

```java
String sql = "SELECT * FROM users WHERE email = '" + email + "'";
```

Correcto: usa parámetros mediante Spring Data JPA, `JdbcTemplate` o consultas preparadas.

```java
jdbcTemplate.query(
    "SELECT * FROM users WHERE email = ?",
    mapper,
    email
);
```

### Validación de entrada

Valida también en el backend aunque el frontend ya valide:

- Longitud máxima de nombre, título y descripción.
- Formato y longitud del email.
- Campos obligatorios.
- Rangos numéricos.
- Valores permitidos para estados.
- Tamaño y tipo de archivos subidos.

La validación de la aplicación mejora el mensaje al usuario; las restricciones SQL protegen la integridad ante cualquier cliente.

### Email

Usa una restricción única:

```sql
CONSTRAINT uq_users_email UNIQUE (email)
```

Normaliza el email antes de guardar, normalmente quitando espacios y usando minúsculas. Decide esta política de forma consistente tanto al registrar como al iniciar sesión.

### Nombres y contenido

Usa `VARCHAR` con límites razonables. No pongas `VARCHAR(10000)` para evitar decidir el tamaño; para texto largo usa `TEXT`, y valida el tamaño máximo desde la aplicación.

### URLs e imágenes

Si `photo` contiene una URL o ruta, un nombre más descriptivo es:

```sql
photo_url VARCHAR(500) NULL
```

No guardes normalmente el archivo binario dentro de la tabla. Guarda la URL o el identificador del objeto en almacenamiento externo. Valida el esquema, tamaño y tipo del archivo desde el backend.

### Claves foráneas

Usa claves foráneas para impedir referencias inválidas. Elige el comportamiento de borrado según el dominio:

- `RESTRICT`: conserva los datos relacionados y obliga a decidir qué hacer.
- `CASCADE`: útil para datos dependientes que no tienen sentido sin el padre.
- `SET NULL`: útil si quieres conservar el registro aunque desaparezca el padre.

No uses `CASCADE` por defecto en datos importantes; un borrado accidental puede propagarse a muchas tablas.

### Índices

Indexa columnas utilizadas con frecuencia en:

- `WHERE`.
- `JOIN`.
- `ORDER BY`.
- Claves foráneas.
- Búsquedas únicas.

No indexes todas las columnas indiscriminadamente: los índices ocupan espacio y hacen más lentos los `INSERT` y `UPDATE`.

### Índices compuestos

Si consultas habitualmente por usuario y fecha:

```sql
CREATE INDEX idx_posts_user_created
ON posts (user_id, created_at);
```

El orden importa. Este índice es especialmente útil para consultas que empiezan filtrando por `user_id` y después ordenan o filtran por `created_at`.

### Privilegios de la base de datos

La aplicación no debería conectarse siempre como `root`. Crea un usuario con solo los permisos necesarios sobre su base de datos. Usa una contraseña fuera del código fuente, mediante variables de entorno o un gestor de secretos.

### Datos sensibles y logs

- No registres contraseñas, tokens ni secretos.
- No devuelvas `password_hash` en los DTOs.
- No expongas errores SQL internos al cliente.
- Cifra las conexiones cuando la aplicación y la base de datos estén en redes no confiables.
- Haz copias de seguridad y prueba periódicamente su restauración.

## 11. Modelo recomendado para tu caso

Una primera versión podría quedar así:

```sql
CREATE TABLE users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT pk_users PRIMARY KEY (id),
    CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;

CREATE TABLE posts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NULL,
    photo_url VARCHAR(500) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT pk_posts PRIMARY KEY (id),
    CONSTRAINT fk_posts_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    INDEX idx_posts_user_created (user_id, created_at)
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;
```

Este diseño mantiene los datos normalizados: el post guarda `user_id`, pero el nombre y la foto del usuario se obtienen mediante una relación o un `JOIN`. Para la API, puedes devolver un DTO con el resumen del autor sin duplicar esos datos en la tabla `posts`.

## 12. Lista de comprobación antes de crear una tabla

- ¿Tiene una clave primaria?
- ¿Cada columna permite `NULL` de forma intencionada?
- ¿Los tipos y tamaños reflejan el dominio real?
- ¿Los campos únicos tienen una restricción `UNIQUE`?
- ¿Las relaciones tienen claves foráneas?
- ¿Las claves foráneas tienen índices?
- ¿El comportamiento de borrado es el correcto?
- ¿Las fechas se guardan de forma consistente?
- ¿Las contraseñas se guardan como hashes?
- ¿La tabla utiliza `InnoDB` y `utf8mb4`?
- ¿La migración se puede ejecutar sobre una base vacía?
- ¿La consulta más habitual tiene los índices necesarios?
- ¿El usuario de la aplicación tiene permisos limitados?
- ¿Los datos sensibles están fuera del código y de los logs?
