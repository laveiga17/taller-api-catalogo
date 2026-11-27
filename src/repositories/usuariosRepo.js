const db = require('../config/db');

const porCorreo = (correo) =>
  db.prepare('SELECT * FROM usuarios WHERE correo = ?').get(correo);

const crear = ({ nombre, correo, passwordHash, rol = 'usuario' }) => {
  const info = db
    .prepare('INSERT INTO usuarios (nombre, correo, password_hash, rol) VALUES (?, ?, ?, ?)')
    .run(nombre, correo, passwordHash, rol);
  return db
    .prepare('SELECT id, nombre, correo, rol, creado_en FROM usuarios WHERE id = ?')
    .get(info.lastInsertRowid);
};

module.exports = { porCorreo, crear };
