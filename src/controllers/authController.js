const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuarios = require('../repositories/usuariosRepo');
const { HttpError } = require('../middleware/errors');

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const registro = async (req, res, next) => {
  try {
    const { nombre, correo, password } = req.body || {};
    if (typeof nombre !== 'string' || !nombre.trim()) throw new HttpError(400, 'El nombre es obligatorio');
    if (typeof correo !== 'string' || !REGEX_CORREO.test(correo.trim()))
      throw new HttpError(400, 'El correo no tiene un formato válido');
    if (typeof password !== 'string' || password.length < 8)
      throw new HttpError(400, 'La contraseña es obligatoria y debe tener al menos 8 caracteres');

    const correoNorm = correo.trim().toLowerCase();
    if (usuarios.porCorreo(correoNorm)) throw new HttpError(409, 'El correo ya está registrado');

    const rounds = parseInt(process.env.BCRYPT_ROUNDS, 10) || 10;
    const passwordHash = await bcrypt.hash(password, rounds);
    // El rol NO se toma del cuerpo: el registro público siempre crea 'usuario'.
    const nuevo = usuarios.crear({ nombre: nombre.trim(), correo: correoNorm, passwordHash, rol: 'usuario' });
    res.status(201).json({ ok: true, data: nuevo });
  } catch (e) {
    next(e);
  }
};

const login = async (req, res, next) => {
  try {
    const { correo, password } = req.body || {};
    if (typeof correo !== 'string' || typeof password !== 'string' || !correo || !password)
      throw new HttpError(400, 'Correo y contraseña son obligatorios');

    const user = usuarios.porCorreo(correo.trim().toLowerCase());
    const valido = user && (await bcrypt.compare(password, user.password_hash));
    if (!valido) throw new HttpError(401, 'Credenciales incorrectas');

    const token = jwt.sign({ rol: user.rol }, process.env.JWT_SECRET, {
      subject: String(user.id),
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
      algorithm: 'HS256',
    });
    res.status(200).json({
      ok: true,
      data: {
        token,
        usuario: { id: user.id, nombre: user.nombre, correo: user.correo, rol: user.rol },
      },
    });
  } catch (e) {
    next(e);
  }
};

module.exports = { registro, login };
