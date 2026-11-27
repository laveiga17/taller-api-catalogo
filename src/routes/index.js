const express = require('express');
const { autenticar, soloAdmin } = require('../middleware/auth');
const auth = require('../controllers/authController');
const prod = require('../controllers/productosController');
const fav = require('../controllers/favoritosController');

const router = express.Router();

// Públicas
router.post('/auth/registro', auth.registro);
router.post('/auth/login', auth.login);
router.get('/productos', prod.listar);
router.get('/productos/:id', prod.obtener);

// Solo administrador
router.post('/productos', autenticar, soloAdmin, prod.crear);
router.put('/productos/:id', autenticar, soloAdmin, prod.actualizar);
router.delete('/productos/:id', autenticar, soloAdmin, prod.eliminar);

// Autenticado
router.get('/favoritos', autenticar, fav.listar);
router.post('/favoritos', autenticar, fav.agregar);
router.delete('/favoritos/:productId', autenticar, fav.quitar);

module.exports = router;
