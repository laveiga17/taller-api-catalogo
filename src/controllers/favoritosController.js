const favoritos = require('../repositories/favoritosRepo');
const productos = require('../repositories/productosRepo');
const { HttpError } = require('../middleware/errors');

const entero = (v, msg) => {
  const n = Number(v);
  if (typeof v === 'boolean' || v === null || v === '' || !Number.isInteger(n) || n <= 0)
    throw new HttpError(400, msg);
  return n;
};

// La identidad del usuario viene SIEMPRE de req.usuario (token verificado).
const listar = (req, res, next) => {
  try {
    res.status(200).json({ ok: true, data: favoritos.listar(req.usuario.id) });
  } catch (e) { next(e); }
};

const agregar = (req, res, next) => {
  try {
    const productoId = entero((req.body || {}).productoId, 'productoId es obligatorio y debe ser un entero positivo');
    if (!productos.porId(productoId)) throw new HttpError(404, 'Producto no encontrado');
    if (favoritos.existe(req.usuario.id, productoId)) throw new HttpError(409, 'El producto ya está en tus favoritos');
    favoritos.agregar(req.usuario.id, productoId);
    res.status(201).json({ ok: true, data: { productoId, mensaje: 'Producto agregado a favoritos' } });
  } catch (e) { next(e); }
};

const quitar = (req, res, next) => {
  try {
    const productoId = entero(req.params.productId, 'productId debe ser un entero positivo');
    // Si el favorito no es del usuario autenticado no se encuentra: no puede borrar el de otro.
    if (!favoritos.quitar(req.usuario.id, productoId)) throw new HttpError(404, 'Favorito no encontrado');
    res.status(200).json({ ok: true, mensaje: 'Favorito eliminado' });
  } catch (e) { next(e); }
};

module.exports = { listar, agregar, quitar };
