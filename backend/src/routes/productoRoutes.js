const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

router.get('/lista', productoController.obtenerProductos);

module.exports = router;