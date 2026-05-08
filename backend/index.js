// index.js
require('dotenv').config(); // Lee tu archivo .env
const app = require('./src/app'); // Importa la configuración de Express

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`✅ Servidor ejecutándose en: http://localhost:${PORT}`);
    console.log(`🔐 Seguridad: Hashing y Sanitización activados`);
});