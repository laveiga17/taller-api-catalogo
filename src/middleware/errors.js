class HttpError extends Error {
  constructor(status, mensaje) {
    super(mensaje);
    this.status = status;
  }
}

function noEncontrada(req, res) {
  res.status(404).json({ ok: false, error: 'Ruta no encontrada' });
}

// Nunca expone detalles internos ni secretos.
// eslint-disable-next-line no-unused-vars
function manejadorErrores(err, req, res, next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ ok: false, error: err.message });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, error: 'JSON inválido en el cuerpo de la petición' });
  }
  console.error('[error interno]', err.message);
  return res.status(500).json({ ok: false, error: 'Error interno del servidor' });
}

module.exports = { HttpError, noEncontrada, manejadorErrores };
