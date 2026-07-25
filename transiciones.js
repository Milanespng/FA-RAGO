// ==========================================
// CONTROL DE PANTALLAS DE CARGA
// ==========================================

// 1. Cuando la página termina de cargar, ocultamos la pantalla negra
window.addEventListener("load", () => {
    const pantallaCarga = document.getElementById("pantalla-carga");
    if (pantallaCarga) {
        // Le damos 1 segundo de "respiro" antes de revelar el nivel
        setTimeout(() => {
            pantallaCarga.classList.add("oculto-carga");
        }, 1000); 
    }
});

// 2. Función para usar en los botones cuando queremos ir a otra página
function cambiarPagina(url) {
    const pantallaCarga = document.getElementById("pantalla-carga");
    if (pantallaCarga) {
        // Hacemos que la pantalla negra vuelva a aparecer
        pantallaCarga.classList.remove("oculto-carga");
        
        // Esperamos 1.5 segundos a que la pantalla esté negra y luego cambiamos de HTML
        setTimeout(() => {
            window.location.href = url;
        }, 1500);
    } else {
        // Respaldo por si falla algo
        window.location.href = url;
    }
}

// ==========================================
// TRANSICIONES SUAVES Y PANTALLA DE CARGA
// ==========================================

function cambiarPagina(urlDestino) {
    const pantallaCarga = document.getElementById("pantalla-carga");
    
    if (pantallaCarga) {
        pantallaCarga.classList.remove("oculto-carga");
    }

    setTimeout(() => {
        window.location.href = urlDestino;
    }, 600); // Espera medio segundo a que termine la animación visual antes de redirigir
}