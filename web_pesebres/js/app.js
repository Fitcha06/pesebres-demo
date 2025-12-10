window.onload = () => {
    setTimeout(() => {
        document.getElementById("loading-screen").style.display = "none";
    }, 800);
};

const figuras = [
    { nombre: "Rey Mago", pista: "Busca cerca del castillo.", encontrado: false },
    { nombre: "Pastor con oveja", pista: "Está donde haya animales.", encontrado: false },
    { nombre: "Ángel", pista: "En lo alto, vigilando.", encontrado: false },
    { nombre: "Niño escondido", pista: "Se esconde detrás de algo grande.", encontrado: false }
];

// Mostrar pantalla principal
function startGame() {
    hideAllScreens();
    document.getElementById("screen-game").classList.remove("hidden");
    cargarFiguras();
}

// Cargar lista de figuras
function cargarFiguras() {
    const cont = document.getElementById("figure-list");
    cont.innerHTML = "";

    figuras.forEach((figura, index) => {
        const card = document.createElement("div");
        card.className = "figure-card";

        card.innerHTML = `
            <div class="figure-title">${figura.nombre}</div>
            <div>Estado: <strong>${figura.encontrado ? "Encontrado ✓" : "Pendiente"}</strong></div>

            <button class="figure-btn" onclick="mostrarPista('${figura.pista}')">
                Ver pista 🔍
            </button>

            <button class="figure-btn" onclick="abrirCamara(${index})">
                Hacer foto 📸
            </button>
        `;

        cont.appendChild(card);
    });

    actualizarProgreso();
}

function mostrarPista(texto) {
    alert("Pista: " + texto);
}

// Cámara real
function abrirCamara(i) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.capture = "environment";

    input.onchange = () => {
        figuras[i].encontrado = true;
        cargarFiguras();
    };

    input.click();
}

// Finalizar recorrido
function finishGame() {
    const encontrados = figuras.filter(f => f.encontrado).length;
    const total = figuras.length;
    const puntos = encontrados * 10;

    hideAllScreens();
    document.getElementById("screen-end").classList.remove("hidden");

    document.getElementById("score").textContent =
        `Has encontrado ${encontrados}/${total} figuras. Puntuación: ${puntos} puntos.`;
}

// Progreso visual
function actualizarProgreso() {
    const total = figuras.length;
    const encontrados = figuras.filter(f => f.encontrado).length;
    const porcentaje = (encontrados / total) * 100;

    document.getElementById("progress-bar").style.width = porcentaje + "%";
}

// Reinicio
function restart() {
    figuras.forEach(f => f.encontrado = false);
    hideAllScreens();
    document.getElementById("screen-start").classList.remove("hidden");
}

function hideAllScreens() {
    document.getElementById("screen-start").classList.add("hidden");
    document.getElementById("screen-game").classList.add("hidden");
    document.getElementById("screen-end").classList.add("hidden");
}