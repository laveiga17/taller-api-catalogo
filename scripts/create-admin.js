// Crea (o actualiza) el administrador local con las variables ADMIN_* del .env.
// Es la ÚNICA forma de obtener el rol admin: el registro público no lo permite.
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../src/config/db');

const nombre = process.env.ADMIN_NOMBRE || 'Administrador';
const correo = (process.env.ADMIN_CORREO || '').trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || '';

if (!correo || password.length < 8) {
  console.error('Define ADMIN_CORREO y ADMIN_PASSWORD (mínimo 8 caracteres) en el .env');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, parseInt(process.env.BCRYPT_ROUNDS, 10) || 10);
const existente = db.prepare('SELECT id FROM usuarios WHERE correo = ?').get(correo);

if (existente) {
  db.prepare("UPDATE usuarios SET rol = 'admin', password_hash = ?, nombre = ? WHERE id = ?")
    .run(hash, nombre, existente.id);
  console.log(`Usuario ${correo} actualizado como administrador.`);
} else {
  db.prepare("INSERT INTO usuarios (nombre, correo, password_hash, rol) VALUES (?, ?, ?, 'admin')")
    .run(nombre, correo, hash);
  console.log(`Administrador ${correo} creado.`);
}
