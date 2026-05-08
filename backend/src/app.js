const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes'); 

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json()); // Manejo de JSON dinámico [cite: 16]

// Dentro de app.js, añade esto junto a las otras rutas:
const productoRoutes = require('./routes/productoRoutes');
app.use('/api/productos', productoRoutes);

// Rutas 
app.use('/api/auth', authRoutes);

// ESTA LÍNEA ES LA QUE FALTA:
module.exports = app;