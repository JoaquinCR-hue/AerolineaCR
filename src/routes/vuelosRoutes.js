const express = require('express');
const router = express.Router();
const {
    obtenerVuelos,
    obtenerVueloPorId,
    crearVuelo,
    editarVuelo,
    eliminarVuelo
} = require('../controllers/vuelosController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

// Públicas
router.get('/obtener', obtenerVuelos);
router.get('/obtener/:id', obtenerVueloPorId);

// Protegidas (Solo Admin)
router.post('/crear', verifyToken, isAdmin, crearVuelo);
router.patch('/editar/:id', verifyToken, isAdmin, editarVuelo);
router.delete('/eliminar/:id', verifyToken, isAdmin, eliminarVuelo);

module.exports = router;
