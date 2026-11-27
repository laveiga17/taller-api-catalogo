const productos = require('../repositories/productosRepo');
const { HttpError } = require('../middleware/errors');

function parseId(valor) {
  const n = Number(valor);
  if (!Number.isInteger(n) || n <= 0) throw new HttpError(400, 'El identificador debe ser un entero positivo');
  return n;
}

// Criterio: campos vacíos/faltantes o con tipo incorrecto -> 400; precio <= 0 -> 422.
function validar(body, { parcialOk = false } = {}) {
  const { nombre, descripcion, categoria, precio } = body || {};
  for (const [campo, valor] of Object.entries({ nombre, descripcion, categoria })) {
    if (typeof valor !== 'string' || !valor.trim())
      throw new HttpError(400, `El campo "${campo}" es obligatorio y no puede estar vacío`);
  }
  if (typeof precio !== 'number' || Number.isNaN(precio))
    throw new HttpError(400, 'El campo "precio" es obligatorio y debe ser numérico');
  if (precio <= 0) throw new HttpError(422, 'El precio debe ser mayor que cero');
  return { nombre: nombre.trim(), descripcion: descripcion.trim(), categoria: categoria.trim(), precio };
}

const listar = (req, res, next) => {
  try {
    const { categoria } = req.query;
    res.status(200).json({ ok: true, data: productos.listar(categoria) });
  } catch (e) { next(e); }
};

const obtener = (req, res, next) => {
  try {
    const p = productos.porId(parseId(req.params.id));
    if (!p) throw new HttpError(404, 'Producto no encontrado');
    res.status(200).json({ ok: true, data: p });
  } catch (e) { next(e); }
};

const crear = (req, res, next) => {
  try {
    const datos = validar(req.body);
    res.status(201).json({ ok: true, data: productos.crear(datos) });
  } catch (e) { next(e); }
};

const actualizar = (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!productos.porId(id)) throw new HttpError(404, 'Producto no encontrado');
    const datos = validar(req.body);
    res.status(200).json({ ok: true, data: productos.actualizar(id, datos) });
  } catch (e) { next(e); }
};

const eliminar = (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (!productos.eliminar(id)) throw new HttpError(404, 'Producto no encontrado');
    // Los favoritos que apuntaban a este producto se eliminan en cascada (FK ON DELETE CASCADE).
    res.status(200).json({ ok: true, mensaje: 'Producto eliminado junto con sus favoritos asociados' });
  } catch (e) { next(e); }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };
