const db = require('../config/db');

const listar = (categoria) => {
  if (categoria) {
    return db
      .prepare('SELECT * FROM productos WHERE categoria = ? COLLATE NOCASE ORDER BY id')
      .all(categoria);
  }
  return db.prepare('SELECT * FROM productos ORDER BY id').all();
};

const porId = (id) => db.prepare('SELECT * FROM productos WHERE id = ?').get(id);

const crear = ({ nombre, descripcion, categoria, precio }) => {
  const info = db
    .prepare('INSERT INTO productos (nombre, descripcion, categoria, precio) VALUES (?, ?, ?, ?)')
    .run(nombre, descripcion, categoria, precio);
  return porId(info.lastInsertRowid);
};

const actualizar = (id, { nombre, descripcion, categoria, precio }) => {
  db.prepare(
    'UPDATE productos SET nombre = ?, descripcion = ?, categoria = ?, precio = ? WHERE id = ?'
  ).run(nombre, descripcion, categoria, precio, id);
  return porId(id);
};

// Los favoritos asociados se eliminan por ON DELETE CASCADE.
const eliminar = (id) => db.prepare('DELETE FROM productos WHERE id = ?').run(id).changes;

module.exports = { listar, porId, crear, actualizar, eliminar };
