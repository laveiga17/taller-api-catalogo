require('dotenv').config();
const express = require('express');
const routes = require('./routes');
const { noEncontrada, manejadorErrores } = require('./middleware/errors');

if (!process.env.JWT_SECRET) {
  console.error('Falta JWT_SECRET en el archivo .env (copia .env.example a .env)');
  process.exit(1);
}

const app = express();
app.use(express.json());
app.get('/api/salud', (req, res) => res.json({ ok: true, estado: 'activo' }));
app.use('/api', routes);
app.use(noEncontrada);
app.use(manejadorErrores);

module.exports = app;
