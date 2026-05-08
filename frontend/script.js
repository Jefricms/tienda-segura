// 🛒 ESTADO GLOBAL
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// --- FUNCIONES GLOBALES DEL CARRITO ---

window.abrirCarrito = () => {
    document.getElementById('modal-carrito').style.display = 'block';
    renderizarCarrito();
};

window.cerrarCarrito = () => {
    document.getElementById('modal-carrito').style.display = 'none';
};

window.añadirAlCarrito = (nombre, precio) => {
    const item = carrito.find(i => i.nombre === nombre);
    if (item) item.cantidad++;
    else carrito.push({ nombre, precio, cantidad: 1 });
    actualizarContadorNav();
};

window.eliminarDelCarrito = (nombre) => {
    carrito = carrito.filter(i => i.nombre !== nombre);
    actualizarContadorNav();
    renderizarCarrito();
};

const actualizarContadorNav = () => {
    const totalItems = carrito.reduce((acc, i) => acc + i.cantidad, 0);
    const statusCarrito = document.querySelector('.user-status');
    if (statusCarrito) {
        statusCarrito.innerHTML = `
            <button onclick="abrirCarrito()" style="background:none; border:none; color:#4f46e5; cursor:pointer; font-weight:600;">
                <i class="fas fa-shopping-cart"></i> Carrito (${totalItems})
            </button>`;
    }
    localStorage.setItem('carrito', JSON.stringify(carrito));
};

const renderizarCarrito = () => {
    const itemsCont = document.getElementById('items-carrito');
    const totalTxt = document.getElementById('total-carrito');
    let total = 0;

    if (carrito.length === 0) {
        itemsCont.innerHTML = `<p style="text-align:center; padding: 20px;">Vacío</p>`;
        totalTxt.innerText = "Total: S/ 0.00";
        return;
    }

    itemsCont.innerHTML = carrito.map(item => {
        total += item.precio * item.cantidad;
        return `<div class="item-carrito">
            <span>${item.nombre} (x${item.cantidad})</span>
            <button class="btn-eliminar" onclick="eliminarDelCarrito('${item.nombre}')">X</button>
        </div>`;
    }).join('');
    totalTxt.innerText = `Total: S/ ${total.toFixed(2)}`;
};

// --- INICIALIZACIÓN POR PÁGINA ---

document.addEventListener('DOMContentLoaded', () => {
    const formRegistro = document.getElementById('form-registro');
    const contenedorProductos = document.getElementById('contenedor-productos');

    // 1. Detectar si estamos en el CATÁLOGO
    if (contenedorProductos) {
        const cargarProductos = async () => {
            try {
                const res = await fetch('http://localhost:3000/api/productos/lista');
                const data = await res.json();
                contenedorProductos.innerHTML = data.map(p => `
                    <div class="producto-card">
                        <i class="fas fa-laptop" style="font-size:2rem; color:#4f46e5"></i>
                        <h3>${p.nombre}</h3>
                        <span class="precio">S/ ${p.precio.toFixed(2)}</span>
                        <button class="btn-primary" onclick="añadirAlCarrito('${p.nombre}', ${p.precio})">Añadir</button>
                    </div>`).join('');
            } catch (e) { contenedorProductos.innerHTML = "<p>Error de conexión</p>"; }
        };
        cargarProductos();
    }

    // 2. Detectar si estamos en REGISTRO
    if (formRegistro) {
        const mensajeFeedback = document.getElementById('mensaje-feedback');
        formRegistro.addEventListener('submit', async (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            mensajeFeedback.innerHTML = "Procesando...";
            try {
                const res = await fetch('http://localhost:3000/api/auth/registrar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ nombre, email, password })
                });
                const d = await res.json();
                mensajeFeedback.innerHTML = res.ok ? `<span style="color:green">✅ ${d.mensaje}</span>` : `<span style="color:red">❌ ${d.mensaje}</span>`;
                if(res.ok) formRegistro.reset();
            } catch (err) { mensajeFeedback.innerText = "Error al registrar"; }
        });
    }

    actualizarContadorNav();
});