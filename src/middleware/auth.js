const jwt = require('jsonwebtoken');
const { HttpError } = require('./errors');

// Verifica firma y expiración. La identidad SIEMPRE sale del token verificado.
function autenticar(req, res, next) {
  const header = req.headers.authorization || '';
  const [esquema, token] = header.split(' ');
  if (esquema !== 'Bearer' || !token) {
    return next(new HttpError(401, 'Token requerido'));
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    req.usuario = { id: payload.sub, rol: payload.rol };
    return next();
  } catch (e) {
    const msg = e.name === 'TokenExpiredError' ? 'Token vencido' : 'Token inválido';
    return next(new HttpError(401, msg));
  }
}

function soloAdmin(req, res, next) {
  if (!req.usuario || req.usuario.rol !== 'admin') {
    return next(new HttpError(403, 'Acceso denegado: se requiere rol administrador'));
  }
  return next();
}

module.exports = { autenticar, soloAdmin };
