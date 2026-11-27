const db = require('../config/db');

const listar = (usuarioId) =>
  db
    .prepare(
      `SELECT f.id AS favorito_id, f.creado_en AS agregado_en,
              p.id AS producto_id, p.nombre, p.descripcion, p.categoria, p.precio
         FROM favoritos f
         JOIN productos p ON p.id = f.producto_id
        WHERE f.usuario_id = ?
        ORDER BY f.id`
    )
    .all(usuarioId);

const existe = (usuarioId, productoId) =>
  !!db
    .prepare('SELECT 1 FROM favoritos WHERE usuario_id = ? AND producto_id = ?')
    .get(usuarioId, productoId);

const agregar = (usuarioId, productoId) =>
  db
    .prepare('INSERT INTO favoritos (usuario_id, producto_id) VALUES (?, ?)')
    .run(usuarioId, productoId);

const quitar = (usuarioId, productoId) =>
  db
    .prepare('DELETE FROM favoritos WHERE usuario_id = ? AND producto_id = ?')
    .run(usuarioId, productoId).changes;

module.exports = { listar, existe, agregar, quitar };
