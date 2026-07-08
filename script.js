const pantalla1 = document.getElementById("pantalla1");
const pantalla2 = document.getElementById("pantalla2");
const inicio = document.querySelector(".inicio");
const seccionSobre = document.getElementById("seccionSobre");

const audio = document.getElementById("audio");
const disco = document.getElementById("disco");
const titulo = document.getElementById("titulo");
const barra = document.getElementById("barra");
const listaCanciones = document.querySelectorAll(".lista ul li");

// ==========================================================================
// 1. FLUJO DE PANTALLAS (BIENVENIDA)
// ==========================================================================

// De la introducción (.inicio) al Sobre/Carta (.sobre)
document.getElementById("verCarta").onclick = () => {
    inicio.style.display = "none";
    seccionSobre.classList.remove("oculto");
    seccionSobre.style.display = "block"; 
}

// Del Sobre/Carta al Reproductor Musical (pantalla2)
document.getElementById("entrar").onclick = () => {
    pantalla1.style.display = "none";
    pantalla2.classList.remove("oculto");
    pantalla2.style.display = "block";
}

const canciones = [
    "canciones/01.mp3",
    "canciones/02.mp3",
    "canciones/03.mp3",
    "canciones/04.mp3",
    "canciones/05.mp3"
];

const nombres = [
    "Reloj Ingrato",
    "San Lucas",
    "Pálida Luna",
    "Amor Completo",
    "Bonus Track"
];

let actual = 0;

function cambiarCancion(i) {
    actual = i;
    audio.src = canciones[i];
    titulo.innerText = nombres[i];
    audio.play();
    disco.classList.add("girando");
    
    // Resaltar la canción actual en la lista estética
    listaCanciones.forEach((li, index) => {
        if (index === i) {
            li.classList.add("activa");
        } else {
            li.classList.remove("activa");
        }
    });
}

function playPause() {
    if (audio.paused) {
        audio.play();
        disco.classList.add("girando");
    } else {
        audio.pause();
        disco.classList.remove("girando"); // Se pausa la animación
    }
}

function siguiente() {
    actual = (actual + 1) % canciones.length;
    cambiarCancion(actual);
}

function anterior() {
    actual = (actual - 1 + canciones.length) % canciones.length;
    cambiarCancion(actual);
}

/* ==========================================================================
   MEJORAS AGREGADAS: CONTROL DE LA BARRA DE PROGRESO Y PASO AUTOMÁTICO
   ========================================================================== */

// 1. Hace que la barra se mueva automáticamente con la música
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const porcentaje = (audio.currentTime / audio.duration) * 100;
        barra.value = porcentaje;
    }
});

// 2. Permite a tu novia arrastrar la barra para adelantar/atrasar la canción
barra.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (barra.value / 100) * audio.duration;
    }
});

// 3. Cuando termine una canción, pasa automáticamente a la siguiente
audio.addEventListener("ended", () => {
    siguiente();
});