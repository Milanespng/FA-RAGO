// ==========================================
// BASE DE DATOS MUNDO 4 (Clasificación de Palabras)
// ==========================================
const mundo4 = [
    { palabra: "Castillo", categoriaCorrecta: "Lugar", opciones: ["Comida", "Lugar", "Animal"], significado: "Edificio fortificado con altas murallas, usado para defensa.", imagen: "castillo.png" },
    { palabra: "Manzana", categoriaCorrecta: "Comida", opciones: ["Arma", "Lugar", "Comida"], significado: "Fruto comestible del manzano, de forma redondeada.", imagen: "manzana.png" },
    { palabra: "Caballo", categoriaCorrecta: "Animal", opciones: ["Animal", "Objeto", "Comida"], significado: "Mamífero equino, herbívoro, usado para montar o cargar.", imagen: "caballo.png" },
    { palabra: "Espada", categoriaCorrecta: "Arma", opciones: ["Animal", "Lugar", "Arma"], significado: "Arma blanca larga y recta usada por caballeros en la edad medieval.", imagen: "espada.png" },
    { palabra: "Rey", categoriaCorrecta: "Persona", opciones: ["Lugar", "Persona", "Objeto"], significado: "Monarca soberano de un reino. Lleva corona y gobierna a su pueblo.", imagen: "rey.png" }
];

let nivelActual = 0;
let monedasAcumuladas = 0;
let calificaciones = []; 
let tiempoInicio;
let intervaloReloj;
let juegoIniciado = false; 

const panelOpciones = document.querySelector(".panel-opciones-pergaminos");
const textoPalabraObjetivo = document.getElementById("palabra-objetivo");
const textoReloj = document.getElementById("temporizador");
const filaCentral = document.querySelector(".fila-central");
const filaInferior = document.querySelector(".fila-inferior");
const zonaCalificacion = document.getElementById("zona-calificacion");
const textoMonedasGanadas = document.getElementById("monedas-ganadas");
const botonesEstrellas = document.querySelectorAll(".btn-estrella");
const hudMonedas = document.getElementById("monedas-nivel");
const hudEstrellas = document.getElementById("estrellas-nivel");
const btnIniciarReto = document.getElementById("btn-iniciar-reto");

// --- EVENTOS DEL MODAL DE SIGNIFICADO ---
const btnSignificado = document.getElementById("btn-ver-significado");
const modalSignificado = document.getElementById("modal-significado");
const btnCerrarSig = document.getElementById("btn-cerrar-significado");

btnSignificado.addEventListener("click", () => modalSignificado.classList.remove("modal-oculto"));
btnCerrarSig.addEventListener("click", () => modalSignificado.classList.add("modal-oculto"));

// --- INICIO DEL RETO ---
btnIniciarReto.addEventListener("click", () => {
    btnIniciarReto.style.display = "none"; 
    filaCentral.classList.remove("bloqueado");
    filaInferior.classList.remove("bloqueado"); 
    juegoIniciado = true;
    iniciarPregunta();
    
    // Auto-scroll hacia los botones para que el jugador sepa que están abajo
    setTimeout(() => {
        filaInferior.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
});

function iniciarPregunta() {
    if (nivelActual >= mundo4.length) {
        finalizarMundo();
        return;
    }

    const nivel = mundo4[nivelActual];
    zonaCalificacion.classList.add("oculta");
    filaCentral.classList.remove("oculta");
    filaInferior.classList.remove("oculta");
    panelOpciones.innerHTML = "";

    // Mostrar palabra en el centro
    textoPalabraObjetivo.textContent = nivel.palabra;

    if (!juegoIniciado) {
        filaCentral.classList.add("bloqueado");
        filaInferior.classList.add("bloqueado");
    }

    // Mezclar las categorías
    const opcionesMezcladas = [...nivel.opciones].sort(() => Math.random() - 0.5);

    opcionesMezcladas.forEach(opcion => {
        const boton = document.createElement("button");
        boton.classList.add("btn-pergamino");
        boton.textContent = opcion;
        boton.addEventListener("click", () => verificarRespuesta(opcion, nivel.categoriaCorrecta, boton));
        panelOpciones.appendChild(boton);
    });

    if (juegoIniciado) iniciarTemporizador();
}

function iniciarTemporizador() {
    clearInterval(intervaloReloj);
    tiempoInicio = Date.now();
    intervaloReloj = setInterval(() => {
        const tiempoActual = (Date.now() - tiempoInicio) / 1000;
        textoReloj.textContent = tiempoActual.toFixed(2) + "s";
    }, 50);
}

function verificarRespuesta(seleccion, correcta, botonClicado) {
    if (seleccion === correcta) {
        clearInterval(intervaloReloj);
        const tiempoTomado = (Date.now() - tiempoInicio) / 1000;

        let monedasGanadas = 10; 
        if (tiempoTomado <= 3) monedasGanadas = 50; 
        else if (tiempoTomado <= 6) monedasGanadas = 30; 
        
        monedasAcumuladas += monedasGanadas;
        hudMonedas.textContent = monedasAcumuladas;
        textoMonedasGanadas.textContent = monedasGanadas;

        // Actualizar Modal de Significado
        const nivel = mundo4[nivelActual];
        document.getElementById("sig-titulo").textContent = nivel.palabra.toUpperCase();
        document.getElementById("sig-texto").textContent = nivel.significado;
        document.getElementById("sig-img").src = "../../img/items/" + nivel.imagen;

        filaCentral.classList.add("oculta");
        filaInferior.classList.add("oculta");
        zonaCalificacion.classList.remove("oculta");

        // Auto-scroll a la calificación
        setTimeout(() => {
            zonaCalificacion.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);

    } else {
        botonClicado.style.backgroundColor = "#e74c3c";
        botonClicado.style.color = "#fff";
        setTimeout(() => {
            botonClicado.style.backgroundColor = "#f5deb3";
            botonClicado.style.color = "#2c1e16";
        }, 500);
    }
}

// --- SISTEMA DE DIFICULTAD (EMOJIS) ---
function obtenerDatosDificultad(promedio) {
    const nivelRedondeado = Math.round(promedio);
    if (nivelRedondeado === 1) return { emoji: "😴", texto: "muy fácil" };
    if (nivelRedondeado === 2) return { emoji: "🥱", texto: "fácil" };
    if (nivelRedondeado === 3) return { emoji: "😊", texto: "bueno" };
    if (nivelRedondeado === 4) return { emoji: "💀", texto: "difícil" };
    if (nivelRedondeado === 5) return { emoji: "😈", texto: "muy difícil" };
    return { emoji: "😊", texto: "bueno" }; 
}

botonesEstrellas.forEach(boton => {
    boton.addEventListener("click", (e) => {
        const valorEstrella = parseInt(boton.getAttribute("data-valor"));
        calificaciones.push(valorEstrella);
        
        const suma = calificaciones.reduce((a, b) => a + b, 0);
        const promedio = (suma / calificaciones.length).toFixed(1);
        
        const datosExtra = obtenerDatosDificultad(promedio);
        hudEstrellas.textContent = `${promedio} ${datosExtra.emoji} ${datosExtra.texto}`;

        nivelActual++;
        iniciarPregunta();

        // Volver a subir la pantalla al cargar la nueva pregunta
        if(nivelActual < mundo4.length) {
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 100);
        }
    });
});

function finalizarMundo() {
    alert("¡Felicidades! Has organizado la Biblioteca del Reino.\nMonedas totales: " + monedasAcumuladas);
    
    let monedasTotales = parseInt(localStorage.getItem("escriba_monedas") || "0");
    localStorage.setItem("escriba_monedas", monedasTotales + monedasAcumuladas);
    
    const hudActual = hudEstrellas.textContent; 
    localStorage.setItem("escriba_dificultad_global", hudActual);
    
    // Desbloquear Mundo 5 (Final) al terminar el 4
    let mundoActual = parseInt(localStorage.getItem("escriba_mundo_actual")) || 1;
    if (mundoActual < 5) localStorage.setItem("escriba_mundo_actual", 5);

    cambiarPagina('../../mapa.html');
}

// Cargar Avatar y Progreso
document.addEventListener("DOMContentLoaded", () => {
    const perfilGuardado = localStorage.getItem("escriba_perfil");
    if (perfilGuardado) {
        const perfil = JSON.parse(perfilGuardado);
        document.getElementById("hud-personaje").textContent = perfil.personaje || "Desconocido";
        document.getElementById("hud-real").textContent = "Jugador: " + (perfil.nombreReal || "---");
        
        const avatarImg = document.querySelector(".avatar-caminando");
        const nombreImagen = perfil.imgPersonaje || "miku.png";
        if (avatarImg) avatarImg.src = "../../img/personajes/" + nombreImagen;
    }
    
    const monedasIniciales = localStorage.getItem("escriba_monedas") || "0";
    hudMonedas.textContent = monedasIniciales;
    monedasAcumuladas = parseInt(monedasIniciales);

    const difPrevia = localStorage.getItem("escriba_dificultad_global");
    if (difPrevia) hudEstrellas.textContent = difPrevia;

    iniciarPregunta();
});