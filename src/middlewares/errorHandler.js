const responseHandler = require('../utils/responseHandler');

/**
 * Middleware global para capturar y estandarizar todos los errores de la aplicación.
 */
const errorHandler = (err, req, res, next) => {
    console.error(`[Error]: ${err.message}`);
    
    // Si el error tiene un status específico, lo usamos; si no, 500.
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Error interno del servidor';

    return responseHandler.error(res, message, err, statusCode);
};

module.exports = errorHandler;
