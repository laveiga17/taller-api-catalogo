# Guía extensa para el video (10 a 15 minutos)

Requisitos del taller: pantalla compartida, audio claro, código legible, **ambos integrantes se identifican y hacen una explicación técnica**. Súbelo a YouTube como *no listado* o a Drive con acceso de lectura por enlace.

## Preparación antes de grabar (15 min)

1. Instala y prueba: `npm install`, `cp .env.example .env`, cambia `JWT_SECRET` y `ADMIN_PASSWORD`.
2. Borra la base para partir limpio: elimina `db/catalogo.sqlite*`.
3. Ejecuta `npm run db:init`, `npm run db:seed`, `npm run admin:create` una vez de práctica.
4. Importa en Postman la colección y el entorno; escribe `adminPassword`.
5. Abre en VS Code, en pestañas y en este orden: `README.md`, `db/schema.sql`, `src/app.js`, `src/routes/index.js`, `src/middleware/auth.js`, `src/controllers/authController.js`, `src/controllers/productosController.js`, `src/controllers/favoritosController.js`, `scripts/create-admin.js`.
6. Sube el tamaño de letra del editor (Ctrl + `+`, ~18 pt) y del terminal. Cierra notificaciones.
7. Graba con OBS o Teams/Meet (pantalla completa, micrófono). Haz una prueba de 20 segundos para verificar el audio.
8. Decidan quién habla en cada bloque (sugerencia abajo). Ensayen una vez con cronómetro.

## Guion con tiempos

### 0:00 – 1:00 · Presentación (ambos)
- Cada uno dice nombre completo, carrera/curso y qué parte desarrolló.
- Una frase del propósito: "API REST con Node.js y Express que gestiona un catálogo de productos y favoritos personales, con base de datos, JWT y roles".
- Muestra el repositorio de GitHub (público) y el historial de commits con aportes de los dos.

### 1:00 – 2:30 · Estructura y arquitectura (Integrante 1)
- Muestra el árbol de carpetas y explica la separación: **rutas → controladores → repositorios (acceso a datos)**.
- Abre `package.json`: dependencias (express, better-sqlite3, jsonwebtoken, bcryptjs, dotenv) y scripts.
- Muestra `.env.example` vs `.env`; enseña `.gitignore` (no se suben `.env`, `node_modules` ni la base).
- Idea clave a decir: "los secretos están en variables de entorno, nunca en el código".

### 2:30 – 4:30 · Base de datos (Integrante 1)
- Abre `db/schema.sql` y explica las 3 tablas.
- Remarca restricciones: `UNIQUE` en correo, `CHECK (precio > 0)`, `CHECK` del rol, `UNIQUE(usuario_id, producto_id)` en favoritos.
- Explica por qué SQLite (archivo local, relacional, integridad referencial, fácil de reproducir).
- Explica `ON DELETE CASCADE`: al eliminar un producto se eliminan sus favoritos, para no dejar datos huérfanos.
- Muestra `src/config/db.js` (`foreign_keys = ON`) y `repositories/` con consultas parametrizadas (sin concatenar strings → evita inyección SQL).

### 4:30 – 5:30 · Inicialización y administrador (Integrante 1)
- En terminal: `npm run db:init`, `npm run db:seed`, `npm run admin:create`.
- Abre `scripts/create-admin.js`: el admin **solo** se crea por script local con variables `ADMIN_*`.
- Muestra `authController.registro`: el rol se fija en `'usuario'` y se ignora lo que mande el cliente.
- Inicia el servidor: `npm start` y abre `http://localhost:3000/api/salud`.

### 5:30 – 8:00 · Autenticación JWT (Integrante 2)
- Abre `authController.js`:
  - Validación de campos y formato de correo.
  - Hash con **bcrypt** (explica que no se guarda la contraseña, solo el hash).
  - Login: compara con `bcrypt.compare`, firma el JWT con `JWT_SECRET`, `sub` = id y `rol`, con vencimiento (`JWT_EXPIRES_IN`).
  - Mensaje único "Credenciales incorrectas" para no revelar si el correo existe.
- Abre `middleware/auth.js`:
  - `autenticar`: lee `Authorization: Bearer`, `jwt.verify` valida **firma y expiración**; 401 si falta, es inválido o venció.
  - `soloAdmin`: 403 si el rol no es admin.
- **Demo en Postman:** registro (201), correo duplicado (409), login (200 + token), credenciales incorrectas (401). Copia el token en jwt.io (solo muestra el payload; aclara que no contiene contraseña).

### 8:00 – 10:30 · Productos y roles (Integrante 2)
- Abre `routes/index.js`: qué rutas son públicas, cuáles `autenticar + soloAdmin`.
- Abre `productosController.js`: función `validar` y el criterio de códigos (400 vs 422).
- **Demo en Postman** (carpeta B y C):
  - Listar y filtrar por categoría (`?categoria=Tecnología`).
  - Con token admin: crear (201), actualizar (200).
  - Precio 0 / negativo → 422; campos vacíos → 400; id inexistente → 404.
  - Sin token → 401; token inválido/vencido → 401.
  - Con token de usuario normal: crear/editar/eliminar → **403**.

### 10:30 – 12:30 · Favoritos y aislamiento (Integrante 1)
- Abre `favoritosController.js` y señala la línea clave: usa `req.usuario.id` (sale del **token verificado**), nunca un id enviado por el cliente.
- **Demo** (carpeta D): agregar (201), duplicado (409), producto inexistente (404), listar.
- **Aislamiento A/B:** B lista y ve 0; B intenta borrar el favorito de A → 404; A lo sigue teniendo.
- Quitar favorito (200).

### 12:30 – 13:30 · Eliminación, cascada y persistencia (Integrante 2)
- Carpeta E: elimina un producto que está en favoritos; muestra que el favorito desaparece (cascada) y que GET del producto da 404.
- **Persistencia:** en terminal presiona Ctrl+C, ejecuta `npm start` de nuevo y corre la carpeta F: los productos y el login siguen funcionando.

### 13:30 – 14:30 · Colección completa y resumen (ambos)
- Ejecuta la colección completa con el **Runner** (de A a E) y muestra todas las aserciones en verde.
- Muestra el README: integrantes, requisitos, instalación, variables, inicialización, comandos, rutas y pruebas.
- Cierre breve de cada uno: qué aprendió y qué mejoraría (paginación, refresh tokens, limitación de intentos de login, pruebas automáticas).

## Checklist final antes de subir
- [ ] Se ven y se escuchan ambos integrantes; ambos se identifican.
- [ ] Duración entre 10 y 15 minutos.
- [ ] Código y terminal legibles.
- [ ] No se muestra tu `.env` real ni contraseñas (usa el editor solo con `.env.example`; si debes abrir `.env`, cuida de no mostrar el secreto).
- [ ] Enlace con acceso de lectura (YouTube no listado o Drive "cualquiera con el enlace"), pegado en el README y en la entrega.
- [ ] Repositorio **público** con historial de commits de ambos.

## Consejos de grabación
- Habla despacio; di en voz alta qué petición haces y qué código esperas **antes** de pulsar *Send*.
- Si algo falla, explícalo: demuestra que entiendes el flujo.
- Preguntas probables del profesor: ¿por qué 422 y no 400?, ¿cómo evitas que un usuario se haga admin?, ¿qué pasa con los favoritos al borrar un producto?, ¿cómo se verifica la expiración del token?, ¿por qué consultas parametrizadas?
