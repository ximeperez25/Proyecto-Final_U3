document.getElementById('btnReforestar').addEventListener('click', function() {
    let numVoluntarios = parseInt(document.getElementById('voluntarios').value);
    let arbolesBase = parseInt(document.getElementById('arbolesBase').value);
    let resultadoDiv = document.getElementById('resultadoReforestacion');

    if (isNaN(numVoluntarios) || isNaN(arbolesBase) || numVoluntarios <= 0 || arbolesBase <= 0) {
        resultadoDiv.style.display = 'block';
        resultadoDiv.innerHTML = '<div class="res-recomendacion"><strong>Por favor, ingresa números enteros válidos.</strong></div>';
        return;
    }

    let acumuladorArboles = 0;
    let detalleHTML = "<div style='font-weight: 600; margin-bottom: 0.3rem;'>Detalle por iteración:</div><ul style='list-style: disc; margin-left: 1.2rem; margin-bottom: 0.8rem; font-size: 0.9rem;'>";

    for (let i = 1; i <= numVoluntarios; i++) {
        let arbolesPlantados = arbolesBase + (i % 3); 
        acumuladorArboles += arbolesPlantados;
        detalleHTML += `<li>Voluntario ${i} sembró ${arbolesPlantados} árboles</li>`;
    }
    detalleHTML += "</ul>";

    let promedio = acumuladorArboles / numVoluntarios;

    resultadoDiv.style.display = 'block';
    resultadoDiv.innerHTML = `
        <div style="background: #f8f9fa; border: 1px solid #e2e8f0; padding: 1rem; border-radius: 8px; margin-bottom: 0.8rem;">
            ${detalleHTML}
        </div>
        <div class="res-item"><strong>Total de árboles:</strong> <span>${acumuladorArboles}</span></div>
        <div class="res-item"><strong>Promedio por voluntario:</strong> <span>${promedio.toFixed(2)}</span></div>
        <div class="res-recomendacion"><strong>Mensaje ecológico:</strong> ¡Gran trabajo en equipo protegiendo nuestros bosques!</div>
    `;
});