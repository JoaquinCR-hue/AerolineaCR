/**
 * Wrapper para funciones asíncronas para eliminar la necesidad de try/catch repetitivos.
 */
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
