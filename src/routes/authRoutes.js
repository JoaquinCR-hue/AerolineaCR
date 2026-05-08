const express = require('express');
const router = express.Router();
const {
    registrarUsuario,
    loginUsuario,
    cerrarSesion,
    verificarAutenticacion
} = require('../controllers/authController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.post('/registrar', registrarUsuario);
router.post('/login', loginUsuario);
router.post('/salir', cerrarSesion);
router.get('/verificar', verifyToken, verificarAutenticacion);

module.exports = router;
