// backend/src/controllers/authController.js
const Usuario = require('../models/Usuario');

exports.registrarUsuario = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        // 1. Sanitización/Validación (Requisito OWASP)
        if (!email || !password) {
            return res.status(400).json({ mensaje: "Datos incompletos" });
        }

        // 2. Aplicar Hashing (Obligatorio Semana 8)
        const passwordHasheada = await Usuario.hashPassword(password);
        
        // 3. Crear instancia del modelo (POO)
        const nuevoUsuario = new Usuario(nombre, email, passwordHasheada);

        // Aquí iría la lógica para guardar en BD
        console.log("Usuario creado de forma segura:", nuevoUsuario);

        res.status(201).json({ 
            mensaje: "Usuario registrado exitosamente",
            usuario: { nombre: nuevoUsuario.nombre, email: nuevoUsuario.email }
        });
    } catch (error) {
        res.status(500).json({ mensaje: "Error en el servidor" });
    }
};