const jwt = require('jsonwebtoken');
const responseHandler = require('../utils/responseHandler');

const verifyToken = (req, res, next) => {
    // Leer token desde las cookies
    const token = req.cookies.token;
    
    if (!token) {
        return responseHandler.error(res, 'Acceso denegado. No hay sesión activa.', null, 401);
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decoded;
        next();
    } catch (error) {
        return responseHandler.error(res, 'Sesión expirada o no válida', null, 401);
    }
};

const isAdmin = (req, res, next) => {
    if (req.usuario.rol !== 'ADMIN') {
        return responseHandler.error(res, 'Acceso restringido. Se requiere rol de administrador.', null, 403);
    }
    next();
};

module.exports = { verifyToken, isAdmin };
