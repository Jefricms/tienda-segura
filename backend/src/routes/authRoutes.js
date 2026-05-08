const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta para registrar usuario
router.post('/registrar', authController.registrarUsuario);

module.exports = router;