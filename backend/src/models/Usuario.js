// backend/src/models/Usuario.js
const bcrypt = require('bcryptjs');

class Usuario {
    constructor(nombre, email, password) {
        this.nombre = nombre;
        this.email = email;
        this.password = password; // Esta será la contraseña ya hasheada
    }

    // Método estático para encriptar (Seguridad - Semana 8)
    static async hashPassword(password) {
        const salt = await bcrypt.genSalt(10);
        return await bcrypt.hash(password, salt);
    }
}

module.exports = Usuario;