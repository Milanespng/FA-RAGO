// ==========================================
// BASE DE DATOS MUNDO 3 (Nuevas Palabras + Sílabas)
// ==========================================
const mundo3 = [
    { palabra: "armadura", silabas: ["ar", "ma", "du", "ra"], significado: "Traje defensivo, generalmente de metal, que usaban los guerreros en combate.", imagen: "armadura.png" },
    { palabra: "escudo", silabas: ["es", "cu", "do"], significado: "Arma defensiva que se lleva en el brazo para protegerse de ataques de espadas o flechas.", imagen: "escudo.png" },
    { palabra: "corona", silabas: ["co", "ro", "na"], significado: "Ornamento de oro o metales preciosos para la cabeza, símbolo de realeza o dignidad.", imagen: "corona.png" },
    { palabra: "pócima", silabas: ["pó", "ci", "ma"], significado: "Bebida medicinal o mágica preparada con diversas hierbas y secretos antiguos.", imagen: "pocima.png" },
    { palabra: "herrero", silabas: ["he", "rre", "ro"], significado: "Artesano que forja objetos de hierro, como armas, herramientas o herraduras.", imagen: "herrero.png" }
];

let nivelActual = 0;
let monedasAcumuladas = 0;
let calificaciones = []; 
let tiempoInicio;
let intervaloReloj;
let juegoIniciado = false; 

// Variables para la lógica de sílabas
let silabasEsperadas = [];
let indiceSilabaActual = 0;
let palabraConstruida = "";

const panelOpciones = document.querySelector(".panel-opciones");
const textoConstruccion = document.getElementById("texto-construccion");
const imgReferencia = document.getElementById("img-referencia");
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
    if (nivelActual >= mundo3.length) {
        finalizarMundo();
        return;
    }

    const nivel = mundo3[nivelActual];
    zonaCalificacion.classList.add("oculta");
    filaInferior.classList.remove("oculta");
    panelOpciones.innerHTML = "";

    // Configurar estado inicial
    silabasEsperadas = nivel.silabas;
    indiceSilabaActual = 0;
    palabraConstruida = "";
    
    // Mostrar imagen y guiones
    imgReferencia.src = "../../img/items/" + nivel.imagen;
    textoConstruccion.textContent = "___";
    textoConstruccion.style.color = "#fca048"; // Naranja mientras se construye

    if (!juegoIniciado) filaInferior.classList.add("bloqueado");

    // Mezclar las sílabas
    const opcionesMezcladas = [...nivel.silabas].sort(() => Math.random() - 0.5);

    opcionesMezcladas.forEach(silaba => {
        const boton = document.createElement("button");
        boton.classList.add("btn-opcion");
        boton.textContent = silaba;
        boton.addEventListener("click", () => verificarRespuesta(silaba, boton));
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

function verificarRespuesta(silabaSeleccionada, botonClicado) {
    const silabaCorrecta = silabasEsperadas[indiceSilabaActual];

    // Si el jugador presionó la sílaba en el orden correcto
    if (silabaSeleccionada === silabaCorrecta) {
        
        // Sumar al texto construido
        palabraConstruida += silabaSeleccionada;
        textoConstruccion.textContent = palabraConstruida;
        
        // Deshabilitar botón para que no lo vuelva a presionar
        botonClicado.disabled = true;
        
        // Avanzar a la siguiente sílaba
        indiceSilabaActual++;

        // Si ya completó todas las sílabas, ¡gana el nivel!
        if (indiceSilabaActual === silabasEsperadas.length) {
            clearInterval(intervaloReloj);
            textoConstruccion.style.color = "#2ecc71"; // Verde éxito
            
            const tiempoTomado = (Date.now() - tiempoInicio) / 1000;
            let monedasGanadas = 10; 
            if (tiempoTomado <= 4) monedasGanadas = 50; 
            else if (tiempoTomado <= 8) monedasGanadas = 30; 
            
            monedasAcumuladas += monedasGanadas;
            hudMonedas.textContent = monedasAcumuladas;
            textoMonedasGanadas.textContent = monedasGanadas;

            // Actualizar Modal de Significado
            const nivel = mundo3[nivelActual];
            document.getElementById("sig-titulo").textContent = nivel.palabra.toUpperCase();
            document.getElementById("sig-texto").textContent = nivel.significado;
            document.getElementById("sig-img").src = "../../img/items/" + nivel.imagen;

            filaInferior.classList.add("oculta");
            zonaCalificacion.classList.remove("oculta");
        }

    } else {
        // Error visual si presiona la sílaba equivocada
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
    alert("¡Felicidades! Has forjado todos los pergaminos sagrados.\nMonedas totales: " + monedasAcumuladas);
    
    let monedasTotales = parseInt(localStorage.getItem("escriba_monedas") || "0");
    localStorage.setItem("escriba_monedas", monedasTotales + monedasAcumuladas);
    
    const hudActual = hudEstrellas.textContent; 
    localStorage.setItem("escriba_dificultad_global", hudActual);
    
    // Desbloquear Mundo 4 al terminar el 3
    let mundoActual = parseInt(localStorage.getItem("escriba_mundo_actual")) || 1;
    if (mundoActual < 4) localStorage.setItem("escriba_mundo_actual", 4);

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