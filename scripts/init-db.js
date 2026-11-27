// Crea la base de datos y las tablas (db/schema.sql). Es idempotente.
const db = require('../src/config/db');
console.log('Base de datos inicializada. Tablas:',
  db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map((t) => t.name).join(', '));
