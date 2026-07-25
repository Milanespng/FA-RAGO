// ==========================================
// BASE DE DATOS DEL MUNDO 1 (AHORA CON SIGNIFICADOS)
// ==========================================
const mundo1 = [
    { correcta: "caballo", opciones: ["cavallo", "caballo", "cabalo"], significado: "Mamífero equino, herbívoro, usado antiguamente para montar o cargar.", imagen: "caballo.png" },
    { correcta: "biblioteca", opciones: ["bibloteca", "viblioteca", "biblioteca"], significado: "Lugar donde se conservan, organizan y consultan libros.", imagen: "biblioteca.png" },
    { correcta: "espada", opciones: ["espada", "espaba", "espeda"], significado: "Arma blanca larga, recta, aguda y cortante. Era usada en la edad medieval por caballeros para proteger su reino.", imagen: "espada.png" },
    { correcta: "dragón", opciones: ["bragón", "dragón", "dragon"], significado: "Criatura mitológica con forma de reptil gigante, garras y aliento de fuego. Protagonista de cuentos de fantasía.", imagen: "dragon.png" },
    { correcta: "castillo", opciones: ["castiyo", "castillo", "castilo"], significado: "Edificio fortificado con altas murallas y torres, usado para defensa.", imagen: "castillo.png" }
];

let nivelActual = 0;
let monedasAcumuladas = 0;
let calificaciones = []; 
let tiempoInicio;
let intervaloReloj;
let juegoIniciado = false; 

const panelOpciones = document.querySelector(".panel-opciones");
const btnEscuchar = document.getElementById("btn-escuchar");
const textoReloj = document.getElementById("temporizador");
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
    filaInferior.classList.remove("bloqueado"); 
    juegoIniciado = true;
    iniciarTemporizador();
    reproducirAudioActual(); 
});

function iniciarPregunta() {
    if (nivelActual >= mundo1.length) {
        finalizarMundo();
        return;
    }

    const nivel = mundo1[nivelActual];
    zonaCalificacion.classList.add("oculta");
    filaInferior.classList.remove("oculta");
    panelOpciones.innerHTML = "";

    if (!juegoIniciado) filaInferior.classList.add("bloqueado");

    const opcionesMezcladas = nivel.opciones.sort(() => Math.random() - 0.5);

    opcionesMezcladas.forEach(opcion => {
        const boton = document.createElement("button");
        boton.classList.add("btn-opcion");
        boton.textContent = opcion;
        boton.addEventListener("click", () => verificarRespuesta(opcion, nivel.correcta, boton));
        panelOpciones.appendChild(boton);
    });

    if (juegoIniciado) {
        iniciarTemporizador();
        reproducirAudioActual();
    }
}

function iniciarTemporizador() {
    clearInterval(intervaloReloj);
    tiempoInicio = Date.now();
    intervaloReloj = setInterval(() => {
        const tiempoActual = (Date.now() - tiempoInicio) / 1000;
        textoReloj.textContent = tiempoActual.toFixed(2) + "s";
    }, 50);
}

function reproducirAudioActual() {
    const nivel = mundo1[nivelActual];
    const locucion = new SpeechSynthesisUtterance(nivel.correcta);
    locucion.lang = 'es-ES'; 
    locucion.rate = 0.85; 
    window.speechSynthesis.speak(locucion);
}

btnEscuchar.addEventListener("click", reproducirAudioActual);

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

        // --- ACTUALIZAR LA VENTANA DE SIGNIFICADO AQUÍ ---
        const nivel = mundo1[nivelActual]; 
        document.getElementById("sig-titulo").textContent = nivel.correcta;
        document.getElementById("sig-texto").textContent = nivel.significado;
        document.getElementById("sig-img").src = "../../img/items/" + nivel.imagen; // Ruta a las imágenes

        filaInferior.classList.add("oculta");
        zonaCalificacion.classList.remove("oculta");
    } else {
        botonClicado.style.backgroundColor = "#e74c3c";
        botonClicado.style.color = "#fff";
        setTimeout(() => {
            botonClicado.style.backgroundColor = "#ffffff";
            botonClicado.style.color = "#111111";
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
    });
});

function finalizarMundo() {
    alert("¡Felicidades! Has completado el bosque.\nMonedas totales: " + monedasAcumuladas);
    
    let monedasTotales = parseInt(localStorage.getItem("escriba_monedas") || "0");
    localStorage.setItem("escriba_monedas", monedasTotales + monedasAcumuladas);
    
    const hudActual = hudEstrellas.textContent; 
    localStorage.setItem("escriba_dificultad_global", hudActual);
    
    // Desbloquear Mundo 2 al terminar el 1
    let mundoActual = parseInt(localStorage.getItem("escriba_mundo_actual")) || 1;
    if (mundoActual < 2) localStorage.setItem("escriba_mundo_actual", 2);

    cambiarPagina('../../mapa.html');
}

// Cargar Avatar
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
    
    const difPrevia = localStorage.getItem("escriba_dificultad_global");
    if (difPrevia) hudEstrellas.textContent = difPrevia;

    iniciarPregunta();
});