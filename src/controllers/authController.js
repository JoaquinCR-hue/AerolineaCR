const { Usuario, Role } = require('../index');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const responseHandler = require('../utils/responseHandler');

// Registrar un nuevo usuario
const registrarUsuario = asyncHandler(async (req, res) => {
    const { nombre, email, password, id_rol } = req.body;
    
    const existingUser = await Usuario.findOne({ where: { email } });
    if (existingUser) {
        return responseHandler.error(res, 'El usuario ya existe', null, 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await Usuario.create({
        nombre,
        email,
        clave: hashedPassword,
        id_rol: id_rol || 2 // 2 = CLIENTE por defecto
    });

    return responseHandler.success(res, 'Usuario registrado exitosamente', null, 201);
});

// Login de usuario
const loginUsuario = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const usuario = await Usuario.findOne({
        where: { email },
        include: [{ model: Role, as: 'rol' }]
    });

    if (!usuario) {
        return responseHandler.error(res, 'Credenciales inválidas', null, 400);
    }

    const isMatch = await bcrypt.compare(password, usuario.clave);
    if (!isMatch) {
        return responseHandler.error(res, 'Credenciales inválidas', null, 400);
    }

    const token = jwt.sign(
        { id: usuario.id_usuario, rol: usuario.rol.nombre },
        process.env.JWT_SECRET,
        { expiresIn: '30m' }
    );

    // Enviar token en Cookie HttpOnly
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 30 * 60 * 1000 // 30 minutos
    });

    return responseHandler.success(res, 'Login exitoso', {
        id: usuario.id_usuario,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol.nombre
    });
});

// Cerrar sesión
const cerrarSesion = (req, res) => {
    res.clearCookie('token');
    return responseHandler.success(res, 'Sesión cerrada exitosamente');
};

// Verificar autenticación
const verificarAutenticacion = asyncHandler(async (req, res) => {
    const usuario = await Usuario.findByPk(req.usuario.id, {
        include: [{ model: Role, as: 'rol' }]
    });

    if (!usuario) {
        return responseHandler.error(res, 'Usuario no encontrado', null, 404);
    }

    return responseHandler.success(res, 'Autenticación verificada', {
        id: usuario.id_usuario,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol.nombre
    });
});

module.exports = {
    registrarUsuario,
    loginUsuario,
    cerrarSesion,
    verificarAutenticacion
};
