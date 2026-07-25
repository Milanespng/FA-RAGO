document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. CARGAR DATOS DEL PERFIL Y AVATAR
    // ==========================================
    const perfilGuardado = localStorage.getItem("escriba_perfil");
    if (perfilGuardado) {
        const perfil = JSON.parse(perfilGuardado);
        document.getElementById("dato-jugador").textContent = perfil.nombreReal || "Desconocido";
        document.getElementById("dato-edad").textContent = perfil.edad || "--";
        document.getElementById("dato-personaje").textContent = perfil.personaje || "Escriba";

        // Actualizar la imagen del avatar en el panel y en el mapa
        const avatarImg = document.querySelector(".avatar-img-panel");
        const indicadorMapa = document.querySelector(".avatar-img-mapa"); 
        
        // En mapa.js la ruta hacia la carpeta de imágenes es directa
        const rutaBase = "img/personajes/";
        const nombreImagen = perfil.imgPersonaje || "miku.png";

        if (avatarImg) avatarImg.src = rutaBase + nombreImagen;
        if (indicadorMapa) indicadorMapa.src = rutaBase + nombreImagen;
    }

    // ==========================================
    // 2. CARGAR ESTADÍSTICAS Y RANGO
    // ==========================================
    const monedasTotales = parseInt(localStorage.getItem("escriba_monedas")) || 0;
    const dificultadGlobal = localStorage.getItem("escriba_dificultad_global") || "0.0";
    
    document.getElementById("dato-monedas").textContent = monedasTotales;
    document.getElementById("dato-estrellas").textContent = dificultadGlobal;

    let rango = "Aprendiz";
    if (monedasTotales >= 100 && monedasTotales < 300) rango = "Explorador";
    else if (monedasTotales >= 300 && monedasTotales < 600) rango = "Erudito";
    else if (monedasTotales >= 600) rango = "Maestro Escriba";
    
    const elementoRango = document.getElementById("dato-rango");
    if (elementoRango) elementoRango.textContent = rango;

    // ==========================================
    // 3. LÓGICA DE PROGRESIÓN (POSICIÓN EN EL MAPA)
    // ==========================================
    let mundoActual = parseInt(localStorage.getItem("escriba_mundo_actual")) || 1;

    const coordenadasNodos = [
        { id: 1, x: 15, y: 50 },
        { id: 2, x: 35, y: 50 },
        { id: 3, x: 35, y: 80 },
        { id: 4, x: 70, y: 80 },
        { id: 5, x: 70, y: 30 }
    ];

    const indicador = document.getElementById("indicador-jugador");

    coordenadasNodos.forEach(nodo => {
        const nodoElement = document.getElementById(`nodo-${nodo.id}`);
        if(nodoElement) {
            nodoElement.style.left = `${nodo.x}%`;
            nodoElement.style.top = `${nodo.y}%`;

            if (mundoActual >= nodo.id) {
                nodoElement.classList.remove("locked");
            }
            // Mover avatar miniatura (Con protección de seguridad)
            if (mundoActual === nodo.id) {
                if (indicador) { // <- Esta pequeña línea evita que el juego se rompa
                    indicador.style.left = `${nodo.x}%`;
                    indicador.style.top = `calc(${nodo.y}% - 10px)`; 
                }
            }       
        }
    });
});

// ==========================================
// NAVEGACIÓN A LOS MUNDOS Y MODAL BLOQUEADO
// ==========================================
const modalBloqueado = document.getElementById("modal-bloqueado");

if (document.getElementById("btn-cerrar-bloqueado")) {
    document.getElementById("btn-cerrar-bloqueado").addEventListener("click", () => {
        modalBloqueado.classList.add("modal-oculto");
    });
}

function irAMundo(numeroMundo) {
    let mundoActual = parseInt(localStorage.getItem("escriba_mundo_actual")) || 1;
    
    if (numeroMundo <= mundoActual) {
        if (numeroMundo === 1) cambiarPagina("mundos/mundo1/mundouno.html");
        else if (numeroMundo === 2) cambiarPagina("mundos/mundo2/mundodos.html");
        else if (numeroMundo === 3) cambiarPagina("mundos/mundo3/mundotres.html");
        else if (numeroMundo === 4) cambiarPagina("mundos/mundo4/mundocuatro.html"); // Ruta para el Mundo 4
        else if (numeroMundo === 5) cambiarPagina("mundos/mundo5/mundocinco.html"); // Ruta para el Mundo Final
    } else {
        if (modalBloqueado) {
            modalBloqueado.classList.remove("modal-oculto");
        }
    }
}

// ==========================================
// LÓGICA DE EDICIÓN DE PERFIL
// ==========================================
const btnEditar = document.getElementById("btn-editar-perfil");
const modalEditar = document.getElementById("modal-editar");
const btnGuardarEdicion = document.getElementById("btn-guardar-edicion");
const btnCancelarEdicion = document.getElementById("btn-cancelar-edicion");

if (btnEditar) {
    btnEditar.addEventListener("click", () => {
        const perfilActual = JSON.parse(localStorage.getItem("escriba_perfil"));
        if(perfilActual) {
            document.getElementById("edit-nombre").value = perfilActual.nombreReal;
            document.getElementById("edit-edad").value = perfilActual.edad;
            document.getElementById("edit-personaje").value = perfilActual.personaje;
        }
        modalEditar.classList.remove("oculta");
    });
}

if (btnCancelarEdicion) {
    btnCancelarEdicion.addEventListener("click", () => {
        modalEditar.classList.add("oculta");
    });
}

if (btnGuardarEdicion) {
    btnGuardarEdicion.addEventListener("click", () => {
        const perfilActual = JSON.parse(localStorage.getItem("escriba_perfil")) || {};
        
        const nuevoNombre = document.getElementById("edit-nombre").value.trim();
        const nuevaEdad = document.getElementById("edit-edad").value.trim();
        const nuevoPersonaje = document.getElementById("edit-personaje").value.trim();

        if(nuevoNombre && nuevaEdad && nuevoPersonaje) {
            perfilActual.nombreReal = nuevoNombre;
            perfilActual.edad = nuevaEdad;
            perfilActual.personaje = nuevoPersonaje;
            
            localStorage.setItem("escriba_perfil", JSON.stringify(perfilActual));
            
            document.getElementById("dato-jugador").textContent = perfilActual.nombreReal;
            document.getElementById("dato-edad").textContent = perfilActual.edad;
            document.getElementById("dato-personaje").textContent = perfilActual.personaje;
            
            modalEditar.classList.add("oculta");
        } else {
            alert("Por favor, no dejes campos vacíos.");
        }
    });
}