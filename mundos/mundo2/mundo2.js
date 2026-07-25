// ==========================================
// BASE DE DATOS MUNDO 2 (Palabras Incompletas + Significados)
// ==========================================
const mundo2 = [
    { incompleta: "a _ eja", correcta: "b", opciones: ["b", "v", "d"], significado: "Insecto volador conocido por producir miel y polinizar las flores.", imagen: "abeja.png" },
    { incompleta: "ca _ a", correcta: "s", opciones: ["s", "c", "z"], significado: "Edificio o parte de él que sirve de vivienda.", imagen: "casa.png" },
    { incompleta: "_ ielo", correcta: "h", opciones: ["h", "y", "ll"], significado: "Agua congelada, que se vuelve sólida por el frío.", imagen: "hielo.png" },
    { incompleta: "ha _ a", correcta: "d", opciones: ["d", "t", "p"], significado: "Criatura fantástica con poderes mágicos, usualmente representada como una mujer con alas.", imagen: "hada.png" },
    { incompleta: "ani _ o", correcta: "ll", opciones: ["ll", "y", "ñ"], significado: "Aro pequeño, generalmente de metal precioso, que se lleva en los dedos como adorno.", imagen: "anillo.png" }
];

let nivelActual = 0;
let monedasAcumuladas = 0;
let calificaciones = []; 
let tiempoInicio;
let intervaloReloj;
let juegoIniciado = false; 

const panelOpciones = document.querySelector(".panel-opciones");
const textoPalabraIncompleta = document.getElementById("palabra-incompleta");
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
    iniciarPregunta();
});

function iniciarPregunta() {
    if (nivelActual >= mundo2.length) {
        finalizarMundo();
        return;
    }

    const nivel = mundo2[nivelActual];
    zonaCalificacion.classList.add("oculta");
    filaInferior.classList.remove("oculta");
    panelOpciones.innerHTML = "";

    // Mostrar palabra incompleta en el panel negro
    textoPalabraIncompleta.textContent = nivel.incompleta;

    if (!juegoIniciado) filaInferior.classList.add("bloqueado");

    const opcionesMezcladas = nivel.opciones.sort(() => Math.random() - 0.5);

    opcionesMezcladas.forEach(letra => {
        const boton = document.createElement("button");
        boton.classList.add("btn-opcion");
        boton.textContent = letra;
        boton.addEventListener("click", () => verificarRespuesta(letra, nivel.correcta, boton));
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

        const nivel = mundo2[nivelActual];
        // Reemplazar visualmente el guion por la letra
        textoPalabraIncompleta.textContent = nivel.incompleta.replace("_", correcta);

        let monedasGanadas = 10; 
        if (tiempoTomado <= 3) monedasGanadas = 50; 
        else if (tiempoTomado <= 6) monedasGanadas = 30; 
        
        monedasAcumuladas += monedasGanadas;
        hudMonedas.textContent = monedasAcumuladas;
        textoMonedasGanadas.textContent = monedasGanadas;

        // Actualizar Modal de Significado
        document.getElementById("sig-titulo").textContent = nivel.incompleta.replace("_", correcta).toUpperCase();
        document.getElementById("sig-texto").textContent = nivel.significado;
        document.getElementById("sig-img").src = "../../img/items/" + nivel.imagen;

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
    alert("¡Felicidades! Has restaurado los pergaminos de la aldea.\nMonedas totales: " + monedasAcumuladas);
    
    let monedasTotales = parseInt(localStorage.getItem("escriba_monedas") || "0");
    localStorage.setItem("escriba_monedas", monedasTotales + monedasAcumuladas);
    
    const hudActual = hudEstrellas.textContent; 
    localStorage.setItem("escriba_dificultad_global", hudActual);
    
    // Desbloquear Mundo 3 al terminar el 2
    let mundoActual = parseInt(localStorage.getItem("escriba_mundo_actual")) || 1;
    if (mundoActual < 3) localStorage.setItem("escriba_mundo_actual", 3);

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
    
    // Cargar monedas iniciales para sumar visualmente
    const monedasIniciales = localStorage.getItem("escriba_monedas") || "0";
    hudMonedas.textContent = monedasIniciales;
    monedasAcumuladas = parseInt(monedasIniciales);

    const difPrevia = localStorage.getItem("escriba_dificultad_global");
    if (difPrevia) hudEstrellas.textContent = difPrevia;

    iniciarPregunta();
});