const Producto = require('../models/Producto');

// Datos de prueba (Simulando una base de datos)
const productos = [
    new Producto(1, "Laptop Gamer", 4500, 10),
    new Producto(2, "Mouse Pro", 150, 25),
    new Producto(3, "Teclado Mecánico", 300, 15)
];

exports.obtenerProductos = (req, res) => {
    res.json(productos); // Envío de datos en formato JSON [cite: 16]
};