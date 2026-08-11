document.getElementById('btnAgua').addEventListener('click', function() {
    let personas = parseFloat(document.getElementById('personas').value);
    let litrosPersona = parseFloat(document.getElementById('litros').value);
    let resultadoDiv = document.getElementById('resultadoAgua');

    if (isNaN(personas) || isNaN(litrosPersona) || personas <= 0 || litrosPersona <= 0) {
        resultadoDiv.style.display = 'block';
        resultadoDiv.innerHTML = '<div class="res-recomendacion"><strong>Por favor, ingresa números válidos mayores a 0.</strong></div>';
        return;
    }

    let consumoDiario = personas * litrosPersona;
    let consumoSemanal = consumoDiario * 7;
    let consumoMensual = consumoDiario * 30;

    let recomendacion = "";
    if (consumoDiario > 500) {
        recomendacion = "<strong>Nota ecológica:</strong> Tu consumo es elevado. Te sugerimos revisar fugas y reutilizar agua.";
    } else {
        recomendacion = "<strong>Nota ecológica:</strong> ¡Excelente! Tu consumo está dentro de un rango responsable.";
    }

    resultadoDiv.style.display = 'block';
    resultadoDiv.innerHTML = `
        <div class="res-item"><strong>Consumo Diario:</strong> <span>${consumoDiario.toFixed(2)} litros</span></div>
        <div class="res-item"><strong>Consumo Semanal:</strong> <span>${consumoSemanal.toFixed(2)} litros</span></div>
        <div class="res-item"><strong>Consumo Mensual:</strong> <span>${consumoMensual.toFixed(2)} litros</span></div>
        <div class="res-recomendacion">${recomendacion}</div>
    `;
});