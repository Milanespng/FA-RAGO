// ==========================================
// BASE DE DATOS MUNDO 5 (Construcción de Oraciones)
// ==========================================
const mundo5 = [
    { oracionCorrecta: ["El", "rey", "tiene", "una", "corona"] },
    { oracionCorrecta: ["La", "espada", "es", "muy", "filosa"] },
    { oracionCorrecta: ["El", "dragón", "escupe", "mucho", "fuego"] },
    { oracionCorrecta: ["Un", "mago", "lee", "los", "libros"] },
    { oracionCorrecta: ["La", "princesa", "salvó", "al", "héroe"] }
];

let nivelActual = 0;
let monedasAcumuladas = 0;
let calificaciones = []; 
let tiempoInicio;
let intervaloReloj;
let juegoIniciado = false; 

// Control de la oración
let palabrasEsperadas = [];
let indicePalabraActual = 0;

const panelBanco = document.querySelector(".panel-banco-palabras");
const contenedorOracion = document.getElementById("contenedor-oracion");
const textoReloj = document.getElementById("temporizador");
const filaCentral = document.querySelector(".fila-central");
const filaInferior = document.querySelector(".fila-inferior");
const zonaCalificacion = document.getElementById("zona-calificacion");
const textoMonedasGanadas = document.getElementById("monedas-ganadas");
const botonesEstrellas = document.querySelectorAll(".btn-estrella");
const hudMonedas = document.getElementById("monedas-nivel");
const hudEstrellas = document.getElementById("estrellas-nivel");
const btnIniciarReto = document.getElementById("btn-iniciar-reto");

// --- INICIO DEL RETO ---
btnIniciarReto.addEventListener("click", () => {
    btnIniciarReto.style.display = "none"; 
    filaCentral.classList.remove("bloqueado");
    filaInferior.classList.remove("bloqueado"); 
    juegoIniciado = true;
    iniciarPregunta();
});

function iniciarPregunta() {
    if (nivelActual >= mundo5.length) {
        finalizarJuegoCompleto();
        return;
    }

    const nivel = mundo5[nivelActual];
    zonaCalificacion.classList.add("oculta");
    filaCentral.classList.remove("oculta");
    filaInferior.classList.remove("oculta");
    
    // Limpiar áreas
    panelBanco.innerHTML = "";
    contenedorOracion.innerHTML = "";
    
    palabrasEsperadas = nivel.oracionCorrecta;
    indicePalabraActual = 0;

    if (!juegoIniciado) {
        filaCentral.classList.add("bloqueado");
        filaInferior.classList.add("bloqueado");
    }

    // Mezclar palabras para los botones
    const palabrasMezcladas = [...nivel.oracionCorrecta].sort(() => Math.random() - 0.5);

    palabrasMezcladas.forEach(palabra => {
        const boton = document.createElement("button");
        boton.classList.add("btn-palabra");
        boton.textContent = palabra;
        boton.addEventListener("click", () => verificarPalabra(palabra, boton));
        panelBanco.appendChild(boton);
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

function verificarPalabra(palabraSeleccionada, botonClicado) {
    const palabraCorrecta = palabrasEsperadas[indicePalabraActual];

    // Si la palabra elegida es la que sigue en el orden
    if (palabraSeleccionada === palabraCorrecta) {
        
        // Crear la palabra en el contenedor central
        const palabraColocada = document.createElement("span");
        palabraColocada.classList.add("palabra-colocada");
        palabraColocada.textContent = palabraSeleccionada;
        contenedorOracion.appendChild(palabraColocada);
        
        // Desaparecer el botón clickeado
        botonClicado.disabled = true;
        
        indicePalabraActual++;

        // Si completó toda la oración
        if (indicePalabraActual === palabrasEsperadas.length) {
            clearInterval(intervaloReloj);
            
            const tiempoTomado = (Date.now() - tiempoInicio) / 1000;
            let monedasGanadas = 15; 
            if (tiempoTomado <= 5) monedasGanadas = 60; 
            else if (tiempoTomado <= 10) monedasGanadas = 40; 
            
            monedasAcumuladas += monedasGanadas;
            hudMonedas.textContent = monedasAcumuladas;
            textoMonedasGanadas.textContent = monedasGanadas;

            filaInferior.classList.add("oculta");
            zonaCalificacion.classList.remove("oculta");
        }

    } else {
        // Error visual (Rojo y tiembla)
        botonClicado.style.backgroundColor = "#e74c3c";
        botonClicado.style.color = "#fff";
        botonClicado.style.borderColor = "#c0392b";
        setTimeout(() => {
            botonClicado.style.backgroundColor = "#ecf0f1";
            botonClicado.style.color = "#2c3e50";
            botonClicado.style.borderColor = "#95a5a6";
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

function finalizarJuegoCompleto() {
    // Alerta épica de finalización
    alert("¡Felicidades! Has forjado tu destino y superado todas las pruebas del Reino.\nEres un Maestro Escriba.\nMonedas ganadas en el Castillo: " + monedasAcumuladas);
    
    let monedasTotales = parseInt(localStorage.getItem("escriba_monedas") || "0");
    localStorage.setItem("escriba_monedas", monedasTotales + monedasAcumuladas);
    
    const hudActual = hudEstrellas.textContent; 
    localStorage.setItem("escriba_dificultad_global", hudActual);
    
    // Regresar al mapa final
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