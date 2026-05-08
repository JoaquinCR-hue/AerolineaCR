const { Reserva, Usuario, Vuelo } = require('../index');
const asyncHandler = require('../utils/asyncHandler');
const responseHandler = require('../utils/responseHandler');

// Crear una reserva
const crearReserva = asyncHandler(async (req, res) => {
    const { vuelo_id } = req.body;
    const usuario_id = req.usuario.id;

    const nuevaReserva = await Reserva.create({
        id_usuario: usuario_id,
        id_vuelo: vuelo_id,
        estado: 'CONFIRMADA'
    });

    return responseHandler.success(res, 'Reserva realizada exitosamente', nuevaReserva, 201);
});

// Obtener reservas por usuario
const obtenerReservasPorUsuario = asyncHandler(async (req, res) => {
    const reservas = await Reserva.findAll({
        where: { id_usuario: req.usuario.id },
        include: [{ model: Vuelo, as: 'vuelo' }]
    });
    return responseHandler.success(res, 'Reservas del usuario obtenidas', reservas);
});

// Obtener todas las reservas (Admin)
const obtenerTodasLasReservas = asyncHandler(async (req, res) => {
    const reservas = await Reserva.findAll({
        include: [
            { model: Usuario, as: 'usuario', attributes: ['nombre', 'email'] },
            { model: Vuelo, as: 'vuelo' }
        ],
        order: [['fecha_reserva', 'DESC']]
    });
    return responseHandler.success(res, 'Todas las reservas obtenidas', reservas);
});

module.exports = {
    crearReserva,
    obtenerReservasPorUsuario,
    obtenerTodasLasReservas
};
