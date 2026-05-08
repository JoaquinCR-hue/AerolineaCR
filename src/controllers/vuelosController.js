const { Vuelo } = require('../index');
const asyncHandler = require('../utils/asyncHandler');
const responseHandler = require('../utils/responseHandler');

// Obtener todos los vuelos
const obtenerVuelos = asyncHandler(async (req, res) => {
    const vuelos = await Vuelo.findAll();
    return responseHandler.success(res, 'Vuelos obtenidos exitosamente', vuelos);
});

// Obtener vuelo por ID
const obtenerVueloPorId = asyncHandler(async (req, res) => {
    const vuelo = await Vuelo.findByPk(req.params.id);
    if (!vuelo) {
        return responseHandler.error(res, 'Vuelo no encontrado', null, 404);
    }
    return responseHandler.success(res, 'Vuelo obtenido exitosamente', vuelo);
});

// Crear un nuevo vuelo
const crearVuelo = asyncHandler(async (req, res) => {
    const { numero_vuelo, origen, destino, fecha_salida, fecha_llegada, precio, capacidad } = req.body;
    const nuevoVuelo = await Vuelo.create({
        numero_vuelo,
        origen,
        destino,
        fecha_salida,
        fecha_llegada,
        precio,
        capacidad
    });
    return responseHandler.success(res, 'Vuelo creado exitosamente', nuevoVuelo, 201);
});

// Editar un vuelo
const editarVuelo = asyncHandler(async (req, res) => {
    const vuelo = await Vuelo.findByPk(req.params.id);
    if (!vuelo) {
        return responseHandler.error(res, 'Vuelo no encontrado', null, 404);
    }
    await vuelo.update(req.body);
    return responseHandler.success(res, 'Vuelo actualizado exitosamente', vuelo);
});

// Eliminar un vuelo
const eliminarVuelo = asyncHandler(async (req, res) => {
    const vuelo = await Vuelo.findByPk(req.params.id);
    if (!vuelo) {
        return responseHandler.error(res, 'Vuelo no encontrado', null, 404);
    }
    await vuelo.destroy();
    return responseHandler.success(res, 'Vuelo eliminado exitosamente');
});

module.exports = {
    obtenerVuelos,
    obtenerVueloPorId,
    crearVuelo,
    editarVuelo,
    eliminarVuelo
};
