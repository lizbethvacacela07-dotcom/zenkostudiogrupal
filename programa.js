document.addEventListener("DOMContentLoaded", () => {
    console.log("ZENKO STUDIO cargado correctamente.");

    // ===== LINEA DEL MENU Y BOTON DE SUBIR =====
    const barra = document.querySelector("header");
    const enlaces = document.querySelectorAll("nav a");
    const secciones = document.querySelectorAll("section[id], footer[id]");
    const botonSubir = document.querySelector(".boton-subir");

    function marcarMenu() {
        // Punto de la pantalla donde se cambia de sección
        const bordeBarra = Math.max(barra.getBoundingClientRect().bottom, 0);
        const limite = bordeBarra + (window.innerHeight - bordeBarra) * 0.35;

        let actual = "inicio";

        secciones.forEach((seccion) => {
            if (seccion.getBoundingClientRect().top <= limite) {
                actual = seccion.id;
            }
        });

        // En comentarios o al final de la página se marca Contacto
        const alFinal = window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5;

        if (alFinal || actual === "comentario") {
            actual = "contacto";
        }

        enlaces.forEach((enlace) => {
            enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + actual);
        });

        // El botón de subir no aparece en Inicio
        botonSubir.classList.toggle("mostrar", actual !== "inicio");
    }

    window.addEventListener("scroll", marcarMenu, { passive: true });
    window.addEventListener("resize", marcarMenu);
    marcarMenu();

    // ===== APARECER AL BAJAR =====
    if ("IntersectionObserver" in window) {
        document.documentElement.classList.add("con-animacion");

        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll(".revelar").forEach((elemento) => {
            observador.observe(elemento);
        });
    }

    // ===== NOMBRE DEL ARCHIVO ADJUNTO =====
    const inputArchivo = document.getElementById("archivo-comentario");
    const nombreArchivo = document.getElementById("nombre-archivo");

    if (inputArchivo && nombreArchivo) {
        inputArchivo.addEventListener("change", () => {
            nombreArchivo.textContent = inputArchivo.files.length > 0
                ? inputArchivo.files[0].name
                : "Ningún archivo seleccionado";
        });
    }
});

