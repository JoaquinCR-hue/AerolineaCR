/**
 * Utilitario para estandarizar las respuestas de la API.
 */
const responseHandler = {
    success: (res, message = 'Operación exitosa', data = null, statusCode = 200) => {
        return res.status(statusCode).json({
            status: 'success',
            message,
            data
        });
    },

    error: (res, message = 'Error en el servidor', error = null, statusCode = 500) => {
        return res.status(statusCode).json({
            status: 'error',
            message,
            error: error ? error.message || error : null
        });
    }
};

module.exports = responseHandler;
