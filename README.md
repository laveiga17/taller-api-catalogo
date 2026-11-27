# API REST de Catálogo de Productos y Favoritos

Taller de desarrollo de una API REST con **Node.js + Express**, base de datos **SQLite**, autenticación **JWT** y autorización por **roles**.

## Integrantes

| Integrante | Rol en el proyecto |
|---|---|
| Luis Aveiga | _(completar: p. ej. autenticación, roles y base de datos)_ |
| Luis Aveiga | _(completar: p. ej. productos, favoritos y pruebas Postman)_ |

## Propósito

Gestionar un catálogo de productos (consulta pública, administración solo para administradores) y una lista de favoritos personal para cada usuario autenticado.

## Elección de base de datos: SQLite

- Relacional, con integridad referencial (`FOREIGN KEY`, `UNIQUE`, `CHECK`) que garantiza: sin favoritos duplicados, precio > 0 y rol válido.
- No requiere instalar un servidor: la base es un archivo local, lo que hace el proyecto fácilmente reproducible.
- Se usa `better-sqlite3` (síncrono, rápido y con sentencias preparadas contra inyección SQL).

**Qué pasa con los favoritos al eliminar un producto:** se eliminan automáticamente (`ON DELETE CASCADE`), así los datos siempre quedan consistentes y no hay favoritos huérfanos.

## Requisitos

- Node.js 18 o superior (probado con 22)
- npm
- Postman (para las pruebas)

## Instalación

```bash
git clone <URL_DEL_REPOSITORIO>
cd Taller_API_Aveiga_Luis
npm install
cp .env.example .env      # en Windows: copy .env.example .env
```

## Variables de entorno (`.env`)

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (3000) |
| `DB_PATH` | Ruta del archivo SQLite |
| `JWT_SECRET` | Secreto para firmar JWT. **Cámbialo por uno largo y aleatorio** |
| `JWT_EXPIRES_IN` | Vigencia del token (p. ej. `1h`) |
| `BCRYPT_ROUNDS` | Costo del hash de contraseñas |
| `ADMIN_NOMBRE`, `ADMIN_CORREO`, `ADMIN_PASSWORD` | Datos del administrador (solo los lee el script `admin:create`) |

El archivo `.env` está en `.gitignore`; nunca se sube al repositorio.

## Inicialización de datos y administrador

```bash
npm run db:init       # crea las tablas (db/schema.sql)
npm run db:seed       # inserta 6 productos ficticios
npm run admin:create  # crea el administrador con las variables ADMIN_* del .env
```

El rol `admin` **solo** se obtiene con `npm run admin:create`. El registro público siempre crea usuarios con rol `usuario`, aunque el cuerpo incluya `"rol": "admin"`.

## Ejecución

```bash
npm start       # producción
npm run dev     # con recarga automática (node --watch)
```

Salud del servicio: `GET http://localhost:3000/api/salud`

## Estructura

```
src/
  config/db.js            conexión SQLite y creación de tablas
  middleware/             auth (JWT y roles) y manejo de errores
  routes/                 definición de rutas
  controllers/            validación y lógica HTTP
  repositories/           acceso a datos (SQL)
scripts/                  init-db, seed-productos, create-admin
db/schema.sql             script SQL del modelo de datos
postman/                  colección y entorno de ejemplo (sin secretos)
```

## Modelo de datos

- **usuarios**: id, nombre, correo (único), password_hash, rol (`usuario`|`admin`), creado_en
- **productos**: id, nombre, descripcion, categoria, precio (> 0), creado_en
- **favoritos**: id, usuario_id → usuarios, producto_id → productos, `UNIQUE(usuario_id, producto_id)`

## Rutas (prefijo `/api`)

Formato de respuesta: éxito `{ "ok": true, "data": ... }`; error `{ "ok": false, "error": "mensaje" }`.

| Método y ruta | Acceso | Cuerpo | Respuestas |
|---|---|---|---|
| POST `/auth/registro` | Público | `{nombre, correo, password}` | 201, 400, 409 |
| POST `/auth/login` | Público | `{correo, password}` | 200 (token), 400, 401 |
| GET `/productos?categoria=` | Público | — | 200 |
| GET `/productos/:id` | Público | — | 200, 400, 404 |
| POST `/productos` | Admin | `{nombre, descripcion, categoria, precio}` | 201, 400, 401, 403, 422 |
| PUT `/productos/:id` | Admin | igual que crear | 200, 400, 401, 403, 404, 422 |
| DELETE `/productos/:id` | Admin | — | 200, 401, 403, 404 |
| GET `/favoritos` | Autenticado | — | 200, 401 |
| POST `/favoritos` | Autenticado | `{productoId}` | 201, 400, 401, 404, 409 |
| DELETE `/favoritos/:productId` | Autenticado | — | 200, 401, 404 |

Las rutas protegidas usan la cabecera `Authorization: Bearer <token>`.

### Criterio de códigos

- **200** consulta/actualización/eliminación exitosa; **201** creación.
- **400** cuerpo mal formado, campos vacíos/faltantes, tipos incorrectos o id no numérico.
- **422** dato con formato correcto pero valor inválido de negocio (precio ≤ 0).
- **401** sin token, token inválido o vencido; **403** rol insuficiente.
- **404** recurso inexistente; **409** duplicado (correo o favorito).
- Los errores nunca exponen secretos, hashes ni trazas internas (los 500 devuelven un mensaje genérico).

## Seguridad

- Contraseñas con **bcrypt**; nunca se devuelven contraseñas ni hashes.
- JWT firmado (HS256) con vencimiento; firma y expiración se verifican en cada ruta protegida.
- La identidad en `/favoritos` sale del **token verificado**, nunca del cliente. Un usuario no puede ver ni quitar favoritos de otro.
- Consultas SQL parametrizadas.

## Pruebas con Postman

1. Importa `postman/Taller_API.postman_collection.json` y `postman/Taller_API.postman_environment.json`.
2. Selecciona el entorno **Taller API - Local** y escribe en `adminPassword` la contraseña que pusiste en `ADMIN_PASSWORD` (en el repositorio está un marcador, no la real).
3. Con el servidor en marcha (`npm start`), ejecuta la colección completa con el **Runner**, en orden. Cada petición tiene aserciones de estado HTTP y de campos.
4. Carpetas: A Autenticación · B Productos · C Seguridad y roles · D Favoritos (incluye aislamiento A/B) · E Eliminación y cascada · F Persistencia.
5. **Persistencia:** detén el servidor (Ctrl+C), vuelve a iniciarlo con `npm start` y ejecuta solo la carpeta **F**.
6. **Token vencido real (opcional):** pon `JWT_EXPIRES_IN=5s`, reinicia, inicia sesión, espera 6 s y consulta `/favoritos` → 401 "Token vencido". La colección incluye además una petición con token inválido/expirado precargado.

## Evidencias y video

- `Evidencias_Taller_API.pdf`: capturas de las pruebas.
- Video explicativo (10–15 min): _(pegar enlace de YouTube no listado o Drive)_
