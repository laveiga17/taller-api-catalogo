# Guía para sacar las capturas de evidencia (≈ 15 minutos)

Reúnelas en un solo PDF llamado `Evidencias_Taller_API.pdf` (Word → Guardar como PDF). Usa **Win + Shift + S** para capturar. Escribe debajo de cada una su número y descripción.

| # | Qué capturar | Cómo obtenerla |
|---|---|---|
| 1 | Árbol del proyecto y `.gitignore` / `.env.example` | VS Code, panel de archivos |
| 2 | Inicialización | Terminal con `npm run db:init`, `db:seed`, `admin:create` |
| 3 | Servidor en marcha | `npm start` y `GET /api/salud` |
| 4 | Registro correcto (201) | Postman, petición 01, pestaña Body y Tests |
| 5 | Correo duplicado (409) y credenciales incorrectas (401) | Peticiones 03 y 07 |
| 6 | Login (200 con token) | Petición 05 |
| 7 | CRUD admin: crear 201, actualizar 200, consulta y filtro | Carpeta B |
| 8 | Validaciones: precio 0/negativo (422), campos vacíos (400), inexistente (404) | Carpeta B |
| 9 | Sin token 401 / token vencido 401 / usuario normal 403 | Carpeta C |
| 10 | Favoritos: crear 201, duplicado 409, inexistente 404, listar, quitar | Carpeta D |
| 11 | Aislamiento A/B: B ve 0, B no puede quitar (404), A conserva | Carpeta D |
| 12 | Cascada al eliminar producto | Carpeta E |
| 13 | Persistencia: reinicio de Node (Ctrl+C y `npm start`) y carpeta F | Terminal + Postman |
| 14 | Runner con toda la colección en verde | Postman → Run collection |
| 15 | Repositorio GitHub público con commits de ambos | Navegador |
