document.addEventListener("DOMContentLoaded", () => {
    // 1. Estado del ambiente sonoro
    const audioEstudio = document.getElementById("audio-estudio");
    const estadoAudio = document.getElementById("estado-audio");

    if (audioEstudio && estadoAudio) {
        audioEstudio.addEventListener("play", () => {
            estadoAudio.textContent = "Reproduciendo ambiente sonoro...";
        });

        audioEstudio.addEventListener("pause", () => {
            estadoAudio.textContent = "Ambiente sonoro en pausa";
        });

        audioEstudio.addEventListener("ended", () => {
            estadoAudio.textContent = "Reproducción finalizada";
        });
    }

    // 2. Resaltar enlace activo del menú según la sección visible
    const enlacesMenu = document.querySelectorAll(".nav-banner a[href^='#']");
    const secciones = document.querySelectorAll("header[id], section[id]");

    const actualizarEnlaceActivo = () => {
        let seccionActual = "";
        const desplazamiento = window.scrollY + 140;

        secciones.forEach((seccion) => {
            const top = seccion.offsetTop;
            const alto = seccion.offsetHeight;
            if (desplazamiento >= top && desplazamiento < top + alto) {
                seccionActual = seccion.getAttribute("id");
            }
        });

        enlacesMenu.forEach((enlace) => {
            enlace.classList.remove("activo");
            if (enlace.getAttribute("href") === `#${seccionActual}`) {
                enlace.classList.add("activo");
            }
        });
    };

    window.addEventListener("scroll", actualizarEnlaceActivo);
    actualizarEnlaceActivo();

    // 3. Manejo demostrativo del formulario de contacto
    const formulario = document.getElementById("form-contacto");
    const mensajeConfirmacion = document.getElementById("mensaje-confirmacion");

    if (formulario && mensajeConfirmacion) {
        formulario.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombreInput = document.getElementById("nombre");
            const nombre = nombreInput && nombreInput.value.trim()
                ? nombreInput.value.trim()
                : "visitante";

            mensajeConfirmacion.textContent = `Gracias, ${nombre}. Tu mensaje quedó listo en modo demostrativo.`;
            mensajeConfirmacion.classList.add("visible");
            formulario.reset();
        });
    }

    // 4. Laboratorio generativo con Canvas (Michi Geométrico)
    const canvas = document.getElementById("canvas-arte");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        const btnPaleta1 = document.getElementById("btn-paleta-1");
        const btnPaleta2 = document.getElementById("btn-paleta-2");
        const btnGenerar = document.getElementById("btn-generar");
        const btnGuardarPng = document.getElementById("btn-guardar-png");

        const paletas = [
            ["#FAF4F5", "#D2B5BA", "#9C717A", "#777332"],
            ["#777332", "#D2B5BA", "#FAF4F5", "#9C717A"]
        ];

        let paletaActual = 0;

        function aleatorio(min, max) {
            return Math.random() * (max - min) + min;
        }

        function colorDePaleta() {
            const colores = paletas[paletaActual];
            return colores[Math.floor(Math.random() * colores.length)];
        }

        function dibujarCirculo(x, y, radio, relleno, borde) {
            ctx.beginPath();
            ctx.arc(x, y, radio, 0, Math.PI * 2);
            ctx.fillStyle = relleno;
            ctx.fill();
            if (borde) {
                ctx.lineWidth = 2;
                ctx.strokeStyle = borde;
                ctx.stroke();
            }
        }

        function dibujarCuadro(x, y, lado, relleno, borde) {
            ctx.fillStyle = relleno;
            ctx.fillRect(x, y, lado, lado);
            if (borde) {
                ctx.lineWidth = 2;
                ctx.strokeStyle = borde;
                ctx.strokeRect(x, y, lado, lado);
            }
        }

        function dibujarLinea(x1, y1, x2, y2, color, grosor = 2) {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.lineWidth = grosor;
            ctx.strokeStyle = color;
            ctx.stroke();
        }

        function dibujarFondoYAdornos() {
            const gradiente = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            gradiente.addColorStop(0, "#36171C");
            gradiente.addColorStop(0.55, "#543328");
            gradiente.addColorStop(1, "#9C717A");

            ctx.fillStyle = gradiente;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "rgba(54, 23, 28, 0.72)";
            ctx.fillRect(0, canvas.height - 95, canvas.width, 95);

            for (let i = 0; i < 20; i++) {
                const x = aleatorio(35, canvas.width - 35);
                const y = aleatorio(30, canvas.height - 125);
                const color = colorDePaleta();

                if (i % 3 === 0) {
                    dibujarCirculo(x, y, aleatorio(4, 11), color, "#FAF4F5");
                } else if (i % 3 === 1) {
                    const lado = aleatorio(10, 22);
                    dibujarCuadro(x, y, lado, color, null);
                } else {
                    dibujarLinea(x, y, x + aleatorio(-25, 25), y + aleatorio(-25, 25), color, 2);
                }
            }

            ctx.fillStyle = "#FAF4F5";
            ctx.font = "bold 22px Georgia, serif";
            ctx.fillText("MICHI GEOMÉTRICO", 28, canvas.height - 52);

            ctx.fillStyle = "#D2B5BA";
            ctx.font = "italic 14px Georgia, serif";
            ctx.fillText("Arte generativo · Paleta cálida y oliva", 28, canvas.height - 26);
        }

        function dibujarGatito(cx, cy, colorCuerpo, colorAcento) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(cx + 42, cy + 55);
            ctx.quadraticCurveTo(cx + 105, cy + 35, cx + 92, cy - 15);
            ctx.lineWidth = 12;
            ctx.lineCap = "round";
            ctx.strokeStyle = colorCuerpo;
            ctx.stroke();
            ctx.restore();

            ctx.save();
            ctx.translate(cx, cy + 48);
            ctx.scale(1, 1.15);
            dibujarCirculo(0, 0, 44, colorCuerpo, "#36171C");
            ctx.restore();

            dibujarCirculo(cx, cy + 52, 22, "#FAF4F5", null);

            ctx.beginPath();
            ctx.moveTo(cx - 42, cy - 22);
            ctx.lineTo(cx - 52, cy - 68);
            ctx.lineTo(cx - 12, cy - 46);
            ctx.closePath();
            ctx.fillStyle = colorCuerpo;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "#36171C";
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx + 42, cy - 22);
            ctx.lineTo(cx + 52, cy - 68);
            ctx.lineTo(cx + 12, cy - 46);
            ctx.closePath();
            ctx.fillStyle = colorCuerpo;
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx - 38, cy - 28);
            ctx.lineTo(cx - 45, cy - 56);
            ctx.lineTo(cx - 20, cy - 43);
            ctx.closePath();
            ctx.fillStyle = "#D2B5BA";
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(cx + 38, cy - 28);
            ctx.lineTo(cx + 45, cy - 56);
            ctx.lineTo(cx + 20, cy - 43);
            ctx.closePath();
            ctx.fillStyle = "#D2B5BA";
            ctx.fill();

            dibujarCirculo(cx, cy - 18, 46, colorCuerpo, "#36171C");

            dibujarCirculo(cx - 24, cy - 8, 7, "#D2B5BA", null);
            dibujarCirculo(cx + 24, cy - 8, 7, "#D2B5BA", null);

            dibujarCirculo(cx - 16, cy - 22, 6, "#36171C", null);
            dibujarCirculo(cx + 16, cy - 22, 6, "#36171C", null);
            dibujarCirculo(cx - 18, cy - 24, 2, "#FAF4F5", null);
            dibujarCirculo(cx + 14, cy - 24, 2, "#FAF4F5", null);

            dibujarCirculo(cx, cy - 11, 4.5, colorAcento, null);

            dibujarLinea(cx, cy - 6, cx - 7, cy + 2, "#36171C", 2.2);
            dibujarLinea(cx, cy - 6, cx + 7, cy + 2, "#36171C", 2.2);

            dibujarLinea(cx - 22, cy - 12, cx - 54, cy - 18, "#FAF4F5", 2);
            dibujarLinea(cx - 22, cy - 5, cx - 54, cy - 3, "#FAF4F5", 2);
            dibujarLinea(cx + 22, cy - 12, cx + 54, cy - 18, "#FAF4F5", 2);
            dibujarLinea(cx + 22, cy - 5, cx + 54, cy - 3, "#FAF4F5", 2);

            dibujarCirculo(cx - 18, cy + 88, 11, "#FAF4F5", "#36171C");
            dibujarCirculo(cx + 18, cy + 88, 11, "#FAF4F5", "#36171C");
        }

        function generarComposicion() {
            dibujarFondoYAdornos();
            const colorGato = colorDePaleta();
            const colorAcento = paletaActual === 0 ? "#777332" : "#9C717A";
            const centroX = canvas.width / 2 + aleatorio(-45, 45);
            const centroY = canvas.height / 2 - 15 + aleatorio(-12, 12);
            dibujarGatito(centroX, centroY, colorGato, colorAcento);
        }

        function guardarPNG() {
            const enlace = document.createElement("a");
            enlace.download = "gatito-canvas.png";
            enlace.href = canvas.toDataURL("image/png");
            enlace.click();
        }

        if (btnPaleta1) {
            btnPaleta1.addEventListener("click", () => {
                paletaActual = 0;
                btnPaleta1.classList.add("activo-paleta");
                if (btnPaleta2) btnPaleta2.classList.remove("activo-paleta");
                generarComposicion();
            });
        }

        if (btnPaleta2) {
            btnPaleta2.addEventListener("click", () => {
                paletaActual = 1;
                btnPaleta2.classList.add("activo-paleta");
                if (btnPaleta1) btnPaleta1.classList.remove("activo-paleta");
                generarComposicion();
            });
        }

        if (btnGenerar) {
            btnGenerar.addEventListener("click", generarComposicion);
        }

        if (btnGuardarPng) {
            btnGuardarPng.addEventListener("click", guardarPNG);
        }

        generarComposicion();
    }
});