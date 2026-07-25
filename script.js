document.addEventListener("DOMContentLoaded", () => {
    
    // --- LÓGICA DEL BOTÓN COMENZAR AVENTURA ---
    const btnComenzar = document.getElementById("btn-comenzar");
    const modalBienvenida = document.getElementById("modal-bienvenida");
    
    if (btnComenzar) {
        btnComenzar.addEventListener("click", () => {
            const perfilGuardado = localStorage.getItem("escriba_perfil");
            if (!perfilGuardado) {
                if(modalBienvenida) modalBienvenida.classList.remove("oculta");
            } else {
                window.location.href = "mapa.html";
            }
        });
    }

    // Comprobar si ya existe un perfil guardado al cargar la página
    const perfilGuardado = localStorage.getItem("escriba_perfil");
    if (!perfilGuardado && modalBienvenida) {
        modalBienvenida.classList.remove("oculta");
    }

    // --- LÓGICA DEL PERFIL DEL JUGADOR ---
    const inputNombreReal = document.getElementById("input-nombre-real");
    const inputEdad = document.getElementById("input-edad");
    const inputPersonaje = document.getElementById("input-personaje");
    const btnDado = document.getElementById("btn-dado");
    const btnGuardarPerfil = document.getElementById("btn-guardar-perfil");
    const errorForm = document.getElementById("error-form");

    // 1. Lógica para detectar la selección del personaje (Movida adentro por seguridad)
    const radiosGenero = document.querySelectorAll('input[name="genero"]');
    const previewImg = document.getElementById('preview-img');
    let imagenSeleccionada = 'miku.png'; // Por defecto

    if (radiosGenero.length > 0) {
        radiosGenero.forEach(radio => {
            radio.addEventListener('change', (e) => {
                if(e.target.value === 'Masculino') imagenSeleccionada = 'campesino.png';
                else if(e.target.value === 'Femenino') imagenSeleccionada = 'miku.png';
                else imagenSeleccionada = 'espantapajaros.png';
                
                if(previewImg) previewImg.src = `img/personajes/${imagenSeleccionada}`;
            });
        });
    }

    // Array de nombres medievales para el botón aleatorio
    const nombresMedievales = [
        "Alden", "Rowena", "Gawain", "Elara", "Cedric", 
        "Isolde", "Thorne", "Lysandra", "Bram", "Maeve",
        "Eamon", "Fiona", "Kael", "Seraphina", "Dric"
    ];

    if (btnDado) {
        btnDado.addEventListener("click", () => {
            const nombreAleatorio = nombresMedievales[Math.floor(Math.random() * nombresMedievales.length)];
            inputPersonaje.value = nombreAleatorio;
        });
    }

    // 2. Lógica para Guardar el Perfil (¡Ahora sí incluye la imagen!)
    if (btnGuardarPerfil) {
        btnGuardarPerfil.addEventListener("click", () => {
            const nombreReal = inputNombreReal.value.trim();
            const edad = inputEdad.value.trim();
            const personaje = inputPersonaje.value.trim();
            const generoSelect = document.querySelector('input[name="genero"]:checked');
            const genero = generoSelect ? generoSelect.value : "Femenino";

            // Validación básica
            if (!nombreReal || !edad || !personaje) {
                if(errorForm) errorForm.classList.remove("oculta");
                return;
            }

            if(errorForm) errorForm.classList.add("oculta");
            
            // Crear el objeto del perfil y guardarlo con la imagen seleccionada
            const perfil = {
                nombreReal: nombreReal,
                edad: edad,
                genero: genero,
                personaje: personaje,
                imgPersonaje: imagenSeleccionada // <-- Aquí está la magia
            };
            
            localStorage.setItem("escriba_perfil", JSON.stringify(perfil));
            
            if(modalBienvenida) modalBienvenida.classList.add("oculta");
            window.location.href = "mapa.html";
        });
    }
    
    // --- LÓGICA DE ACCESIBILIDAD Y OPCIONES ---
    const btnAbrirOpciones = document.getElementById("btn-opciones"); 
    const btnCerrarOpciones = document.getElementById("btn-cerrar-opciones");
    const modalOpciones = document.getElementById("modal-opciones");

    const selectTema = document.getElementById("select-tema");
    const selectFuente = document.getElementById("select-fuente");
    const btnTextoNormal = document.getElementById("btn-texto-normal");
    const btnTextoGrande = document.getElementById("btn-texto-grande");
    const toggleEspaciado = document.getElementById("toggle-espaciado");
    const toggleVoz = document.getElementById("toggle-voz");
    const toggleAnimaciones = document.getElementById("toggle-animaciones");

    if(btnAbrirOpciones) btnAbrirOpciones.addEventListener("click", () => modalOpciones.classList.remove("oculta"));
    if(btnCerrarOpciones) btnCerrarOpciones.addEventListener("click", () => modalOpciones.classList.add("oculta"));

    const guardarAjustes = () => {
        const ajustes = {
            tema: selectTema.value,
            fuente: selectFuente.value,
            textoGrande: document.body.classList.contains("texto-grande"),
            espaciado: toggleEspaciado.checked,
            voz: toggleVoz.checked,
            animaciones: toggleAnimaciones.checked
        };
        localStorage.setItem("escriba_ajustes", JSON.stringify(ajustes));
    };

    const aplicarAjustes = () => {
        document.body.classList.remove("tema-pergamino", "tema-crema", "tema-oscuro");
        document.body.classList.remove("fuente-estandar", "fuente-dyslexic", "fuente-comic");

        document.body.classList.add(selectTema.value);
        document.body.classList.add(selectFuente.value);

        document.body.classList.toggle("texto-grande", document.body.classList.contains("texto-grande"));
        document.body.classList.toggle("espaciado-amplio", toggleEspaciado.checked);
        document.body.classList.toggle("animaciones-desactivadas", !toggleAnimaciones.checked);
        
        window.lectorVozActivo = toggleVoz.checked; 
    };

    const cargarAjustes = () => {
        const guardado = JSON.parse(localStorage.getItem("escriba_ajustes"));
        if (guardado) {
            if(selectTema) selectTema.value = guardado.tema;
            if(selectFuente) selectFuente.value = guardado.fuente;
            
            if (guardado.textoGrande && btnTextoGrande) {
                document.body.classList.add("texto-grande");
                btnTextoGrande.classList.add("activo");
                if(btnTextoNormal) btnTextoNormal.classList.remove("activo");
            }

            if(toggleEspaciado) toggleEspaciado.checked = guardado.espaciado;
            if(toggleVoz) toggleVoz.checked = guardado.voz;
            if(toggleAnimaciones) toggleAnimaciones.checked = guardado.animaciones;
        }
        aplicarAjustes();
    };

    if(selectTema) selectTema.addEventListener("change", () => { aplicarAjustes(); guardarAjustes(); });
    if(selectFuente) selectFuente.addEventListener("change", () => { aplicarAjustes(); guardarAjustes(); });
    if(toggleEspaciado) toggleEspaciado.addEventListener("change", () => { aplicarAjustes(); guardarAjustes(); });
    if(toggleVoz) toggleVoz.addEventListener("change", () => { aplicarAjustes(); guardarAjustes(); });
    if(toggleAnimaciones) toggleAnimaciones.addEventListener("change", () => { aplicarAjustes(); guardarAjustes(); });

    if(btnTextoNormal) {
        btnTextoNormal.addEventListener("click", () => {
            document.body.classList.remove("texto-grande");
            btnTextoNormal.classList.add("activo");
            if(btnTextoGrande) btnTextoGrande.classList.remove("activo");
            aplicarAjustes(); guardarAjustes();
        });
    }

    if(btnTextoGrande) {
        btnTextoGrande.addEventListener("click", () => {
            document.body.classList.add("texto-grande");
            btnTextoGrande.classList.add("activo");
            if(btnTextoNormal) btnTextoNormal.classList.remove("activo");
            aplicarAjustes(); guardarAjustes();
        });
    }

    // Ejecutar al inicio
    cargarAjustes();
});