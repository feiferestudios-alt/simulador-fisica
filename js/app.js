// =========================================================================
// FUNCIÓN PARA CAMBIAR DE PESTAÑAS
// =========================================================================
function openTab(evt, tabName) {
    let contenidos = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contenidos.length; i++) { contenidos[i].style.display = "none"; }

    let botones = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < botones.length; i++) { botones[i].classList.remove("active"); }

    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.classList.add("active");
}

// =========================================================================
// FUNCIONES DE DIBUJO VISUAL (CON CANVAS)
// =========================================================================

const COLOR_FRIO = "#b0bec5"; 
const COLOR_CALIENTE = "#ef5350"; 

function dibujarVisualLineal(variacionLongitud) {
    const canvas = document.getElementById('canvas-lineal');
    if (!canvas.getContext) return; 
    const ctx = canvas.getContext('2d');

    const anchoFijoBarra = 20; 
    const yInicial = 60; 
    const xInicial = 20; 
    const longitudPíxelesInicial = 200; 

    const factorEscala = 5000; 
    const expansionVisualPíxeles = variacionLongitud * factorEscala;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = COLOR_FRIO;
    ctx.fillRect(xInicial, yInicial, longitudPíxelesInicial, anchoFijoBarra);

    ctx.fillStyle = COLOR_CALIENTE;
    ctx.fillRect(xInicial + longitudPíxelesInicial, yInicial, expansionVisualPíxeles, anchoFijoBarra);

    ctx.fillStyle = "#333";
    ctx.font = "12px sans-serif";
    ctx.fillText("Estado Frío (L₀)", xInicial, yInicial - 10);
    ctx.fillText("Expansión (ΔL exagerada)", xInicial + longitudPíxelesInicial, yInicial + anchoFijoBarra + 20);
}

function dibujarVisualSuperficial(variacionArea) {
    const canvas = document.getElementById('canvas-superficial');
    const ctx = canvas.getContext('2d');

    const ladoPíxelesInicial = 100; 
    const xInicial = (canvas.width / 2) - (ladoPíxelesInicial / 2); 
    const yInicial = (canvas.height / 2) - (ladoPíxelesInicial / 2);

    const factorEscala = 2000; 
    const expansionLadoPíxeles = Math.sqrt(variacionArea * factorEscala); 

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = COLOR_CALIENTE;
    ctx.fillRect(xInicial - expansionLadoPíxeles, yInicial - expansionLadoPíxeles, 
                 ladoPíxelesInicial + (expansionLadoPíxeles * 2), ladoPíxelesInicial + (expansionLadoPíxeles * 2));

    ctx.fillStyle = COLOR_FRIO;
    ctx.fillRect(xInicial, yInicial, ladoPíxelesInicial, ladoPíxelesInicial);
}

function dibujarVisualVolumetrica(variacionVolumen) {
    const canvas = document.getElementById('canvas-volumetrica');
    const ctx = canvas.getContext('2d');

    const xCentro = canvas.width / 2;
    const yCentro = canvas.height / 2;
    const radioFrío = 50;

    const factorEscala = 1000; 
    const expansionRadioPíxeles = Math.pow(variacionVolumen * factorEscala, 1/3); 

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(xCentro, yCentro, radioFrío + expansionRadioPíxeles, 0, 2 * Math.PI);
    ctx.fillStyle = COLOR_CALIENTE;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(xCentro, yCentro, radioFrío, 0, 2 * Math.PI);
    ctx.fillStyle = COLOR_FRIO;
    ctx.fill();
}


// =========================================================================
// FUNCIONES DE CÁLCULO FÍSICO
// =========================================================================

function calcularLineal() {
    let alfa = parseFloat(document.getElementById('mat-lineal').value);
    let longitudInicial = parseFloat(document.getElementById('L0').value);
    let temperaturaInicial = parseFloat(document.getElementById('Ti-lineal').value);
    let temperaturaFinal = parseFloat(document.getElementById('Tf-lineal').value);

    let cambioTemperatura = temperaturaFinal - temperaturaInicial;
    let variacionLongitud = longitudInicial * alfa * cambioTemperatura;
    let longitudFinal = longitudInicial + variacionLongitud;

    let cajaResultado = document.getElementById('res-lineal');
    cajaResultado.style.display = "block";
    cajaResultado.innerHTML = "<b>Variación Real (ΔL):</b> " + variacionLongitud.toFixed(6) + " m <br>" +
                              "<b>Longitud Final:</b> " + longitudFinal.toFixed(6) + " m";

    dibujarVisualLineal(variacionLongitud);
}

function calcularSuperficial() {
    let beta = parseFloat(document.getElementById('mat-superficial').value);
    let areaInicial = parseFloat(document.getElementById('A0').value);
    let temperaturaInicial = parseFloat(document.getElementById('Ti-superficial').value);
    let temperaturaFinal = parseFloat(document.getElementById('Tf-superficial').value);

    let cambioTemperatura = temperaturaFinal - temperaturaInicial;
    let variacionArea = areaInicial * beta * cambioTemperatura;
    let areaFinal = areaInicial + variacionArea;

    let cajaResultado = document.getElementById('res-superficial');
    cajaResultado.style.display = "block";
    cajaResultado.innerHTML = "<b>Variación Real (ΔA):</b> " + variacionArea.toFixed(6) + " m² <br>" +
                              "<b>Área Final:</b> " + areaFinal.toFixed(6) + " m²";

    dibujarVisualSuperficial(variacionArea);
}

function calcularVolumetrica() {
    let gamma = parseFloat(document.getElementById('mat-volumetrica').value);
    let volumenInicial = parseFloat(document.getElementById('V0').value);
    let temperaturaInicial = parseFloat(document.getElementById('Ti-vol').value);
    let temperaturaFinal = parseFloat(document.getElementById('Tf-vol').value);

    let cambioTemperatura = temperaturaFinal - temperaturaInicial;
    let variacionVolumen = volumenInicial * gamma * cambioTemperatura;
    let volumenFinal = volumenInicial + variacionVolumen;

    let cajaResultado = document.getElementById('res-volumetrica');
    cajaResultado.style.display = "block";
    cajaResultado.innerHTML = "<b>Variación Real (ΔV):</b> " + variacionVolumen.toFixed(6) + " m³ <br>" +
                              "<b>Volumen Final:</b> " + volumenFinal.toFixed(6) + " m³";

    dibujarVisualVolumetrica(variacionVolumen); 
}