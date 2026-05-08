const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta para registro de usuarios
// URL: http://localhost:3000/api/auth/registrar
router.post('/registrar', authController.registrarUsuario);

module.exports = router;