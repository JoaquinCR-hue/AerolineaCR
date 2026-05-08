const express = require('express');
const router = express.Router();
const {
    crearReserva,
    obtenerReservasPorUsuario,
    obtenerTodasLasReservas
} = require('../controllers/reservasController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

// Solo usuarios autenticados
router.post('/crear', verifyToken, crearReserva);
router.get('/mis-reservas', verifyToken, obtenerReservasPorUsuario);

// Solo Admin
router.get('/todas', verifyToken, isAdmin, obtenerTodasLasReservas);

module.exports = router;
