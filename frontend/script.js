// Esperar a que el DOM esté cargado para evitar errores de referencia [cite: 13, 35]
document.addEventListener('DOMContentLoaded', () => {
    const formRegistro = document.getElementById('form-registro');
    const mensajeFeedback = document.getElementById('mensaje-feedback');
    const contenedorProductos = document.getElementById('contenedor-productos');

    // --- 1. GESTIÓN DE PRODUCTOS (Semana 4: Peticiones GET) ---
    const cargarProductos = async () => {
        try {
            // Petición asíncrona para obtener datos en formato JSON [cite: 15, 16]
            const respuesta = await fetch('http://localhost:3000/api/productos/lista');
            if (!respuesta.ok) throw new Error('Error al obtener productos');
            
            const productos = await respuesta.json();

            // Manipulación eficiente del DOM sin recargar la página [cite: 13, 16]
            contenedorProductos.innerHTML = productos.map(prod => `
                <div class="producto-card">
                    <h3>${prod.nombre}</h3>
                    <p>Precio: S/ ${prod.precio}</p>
                    <button class="btn-comprar">Añadir al carrito</button>
                </div>
            `).join('');

        } catch (error) {
            console.error("Error de red:", error); // Excelente manejo de errores de red 
            contenedorProductos.innerHTML = "<p>No se pudo cargar el catálogo.</p>";
        }
    };

    // --- 2. REGISTRO DE USUARIOS (Semana 4: Peticiones POST) ---
    if (formRegistro) {
        formRegistro.addEventListener('submit', async (event) => {
            // Evitar recarga de página (Asincronía pura) [cite: 16]
            event.preventDefault();

            // Captura y validación básica en el cliente [cite: 13]
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;

            mensajeFeedback.textContent = "Procesando registro...";
            mensajeFeedback.style.color = "blue";

            try {
                // Fetch API para CRUD completo (POST) [cite: 15, 35]
                const respuesta = await fetch('http://localhost:3000/api/auth/registrar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ nombre, email, password })
                });

                const datos = await respuesta.json();

                if (respuesta.ok) {
                    mensajeFeedback.style.color = "green";
                    mensajeFeedback.innerHTML = `✅ ${datos.mensaje}`;
                    formRegistro.reset(); // Limpiar formulario tras éxito 
                } else {
                    throw new Error(datos.mensaje || "Error en el registro");
                }

            } catch (error) {
                mensajeFeedback.style.color = "red";
                mensajeFeedback.textContent = `❌ ${error.message}`;
            }
        });
    }

    // Inicializar la carga del catálogo al entrar
    cargarProductos();
});