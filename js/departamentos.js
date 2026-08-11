document.getElementById('selectDepto').addEventListener('change', function() {
    let depto = this.value;
    let contenedor = document.getElementById('infoDepto');

    if (!depto) {
        contenedor.style.display = 'none';
        return;
    }

    let nombre = "", cabecera = "", extension = "", poblacion = "", clima = "", turistico = "", descripcion = "";

    switch(depto) {
        case "alta_verapaz":
            nombre = "Alta Verapaz";
            cabecera = "Cobán";
            extension = "8,686 km²";
            poblacion = "Aprox. 1.3 millones";
            clima = "Templado / Húmedo";
            turistico = "Semuc Champey";
            descripcion = "Conocido por sus hermosas reservas naturales y grutas.";
            break;
        case "baja_verapaz":
            nombre = "Baja Verapaz";
            cabecera = "Salamá";
            extension = "3,129 km²";
            poblacion = "Aprox. 320,000";
            clima = "Cálido / Seco";
            turistico = "Biotopo del Quetzal";
            descripcion = "Tierra del ave nacional y rica en tradiciones culturales.";
            break;
        case "chimaltenango":
            nombre = "Chimaltenango";
            cabecera = "Chimaltenango";
            extension = "1,979 km²";
            poblacion = "Aprox. 750,000";
            clima = "Frío / Templado";
            turistico = "Sitio Arqueológico Iximché";
            descripcion = "Importante centro agrícola e histórico del altiplano central.";
            break;
        case "chiquimula":
            nombre = "Chiquimula";
            cabecera = "Chiquimula";
            extension = "2,376 km²";
            poblacion = "Aprox. 430,000";
            clima = "Cálido";
            turistico = "Basílica de Esquipulas";
            descripcion = "Conocido como la 'Perla del Oriente' y destino de fe.";
            break;
        case "el_progreso":
            nombre = "El Progreso";
            cabecera = "Guastatoya";
            extension = "1,922 km²";
            poblacion = "Aprox. 180,000";
            clima = "Cálido / Seco";
            turistico = "Balnearios y Puentes históricos";
            descripcion = "Departamento de clima cálido ubicado en la región oriental.";
            break;
        case "escuintla":
            nombre = "Escuintla";
            cabecera = "Escuintla";
            extension = "4,384 km²";
            poblacion = "Aprox. 750,000";
            clima = "Cálido";
            turistico = "Puerto San José y Volcán de Pacaya";
            descripcion = "Motor agroindustrial y zona costera de gran importancia.";
            break;
        case "guatemala":
            nombre = "Guatemala";
            cabecera = "Ciudad de Guatemala";
            extension = "2,253 km²";
            poblacion = "Aprox. 3.5 millones";
            clima = "Templado";
            turistico = "Centro Histórico y Paseo Cayalá";
            descripcion = "Departamento central, motor económico y político del país.";
            break;
        case "huehuetenango":
            nombre = "Huehuetenango";
            cabecera = "Huehuetenango";
            extension = "7,403 km²";
            poblacion = "Aprox. 1.4 millones";
            clima = "Frío / Variado";
            turistico = "Ruinas de Zaculeu y Los Cuchumatanes";
            descripcion = "Posee la sierra no volcánica más alta de Centroamérica.";
            break;
        case "izabal":
            nombre = "Izabal";
            cabecera = "Puerto Barrios";
            extension = "9,038 km²";
            poblacion = "Aprox. 450,000";
            clima = "Cálido / Tropical";
            turistico = "Castillo de San Felipe y Lago de Izabal";
            descripcion = "Principal salida al mar Caribe y cuna de la cultura garífuna.";
            break;
        case "jalapa":
            nombre = "Jalapa";
            cabecera = "Jalapa";
            extension = "2,063 km²";
            poblacion = "Aprox. 380,000";
            clima = "Templado / Cálido";
            turistico = "Volcán Jumay";
            descripcion = "Región montañosa con gran riqueza en ganadería y agricultura.";
            break;
        case "jutiapa":
            nombre = "Jutiapa";
            cabecera = "Jutiapa";
            extension = "3,219 km²";
            poblacion = "Aprox. 520,000";
            clima = "Cálido";
            turistico = "Lago de Atescatempa y Cuevas de Anda Luz";
            descripcion = "Conocido como la 'Cuna del Sol', fronterizo con El Salvador.";
            break;
        case "peten":
            nombre = "Petén";
            cabecera = "Flores";
            extension = "35,854 km²";
            poblacion = "Aprox. 550,000";
            clima = "Cálido / Tropical";
            turistico = "Parque Nacional Tikal";
            descripcion = "El departamento más extenso y cuna de la civilización Maya.";
            break;
        case "quetzaltenango":
            nombre = "Quetzaltenango";
            cabecera = "Quetzaltenango (Xela)";
            extension = "1,951 km²";
            poblacion = "Aprox. 800,000";
            clima = "Frío";
            turistico = "Cerro del Baúl y Fuentes Georginas";
            descripcion = "Importante centro cultural, educativo y comercial del occidente.";
            break;
        case "quiche":
            nombre = "Quiché";
            cabecera = "Santa Cruz del Quiché";
            extension = "8,378 km²";
            poblacion = "Aprox. 1.1 millones";
            clima = "Frío / Templado";
            turistico = "Sitio Arqueológico Q'umarkaj";
            descripcion = "Tierra de historia maya-quiché y hermosos paisajes montañosos.";
            break;
        case "retalhuleu":
            nombre = "Retalhuleu";
            cabecera = "Retalhuleu";
            extension = "1,856 km²";
            poblacion = "Aprox. 350,000";
            clima = "Cálido";
            turistico = "Parques del IRTRA (Xocomil / Xetulul)";
            descripcion = "Capital de la alegría y centro turístico de parques recreativos.";
            break;
        case "sacatepequez":
            nombre = "Sacatepéquez";
            cabecera = "Antigua Guatemala";
            extension = "465 km²";
            poblacion = "Aprox. 350,000";
            clima = "Fresco / Templado";
            turistico = "Arco de Santa Catalina";
            descripcion = "Famoso por su arquitectura colonial y herencia cultural.";
            break;
        case "san_marcos":
            nombre = "San Marcos";
            cabecera = "San Marcos";
            extension = "3,791 km²";
            poblacion = "Aprox. 1.1 millones";
            clima = "Frío / Cálido (Costa)";
            turistico = "Volcán Tacaná";
            descripcion = "El punto más alto de Centroamérica en su volcán fronterizo.";
            break;
        case "santa_rosa":
            nombre = "Santa Rosa";
            cabecera = "Cuilapa";
            extension = "2,955 km²";
            poblacion = "Aprox. 390,000";
            clima = "Cálido";
            turistico = "Playas de Monterrico";
            descripcion = "Destino turístico de manglares, playas y producción de café.";
            break;
        case "solola":
            nombre = "Sololá";
            cabecera = "Sololá";
            extension = "1,061 km²";
            poblacion = "Aprox. 480,000";
            clima = "Frío / Templado";
            turistico = "Lago de Atitlán";
            descripcion = "Rodeado por uno de los lagos más bellos y visitados del mundo.";
            break;
        case "suchitepequez":
            nombre = "Suchitepéquez";
            cabecera = "Mazatenango";
            extension = "2,510 km²";
            poblacion = "Aprox. 580,000";
            clima = "Cálido";
            turistico = "Ruinas de Iximché sur / Zonas cafetaleras";
            descripcion = "Fértil planicie sur con gran tradición comercial y deportiva.";
            break;
        case "totonicapan":
            nombre = "Totonicapán";
            cabecera = "Totonicapán";
            extension = "1,061 km²";
            poblacion = "Aprox. 450,000";
            clima = "Frío";
            turistico = "Riscos de Momostenango y Bosques comunales";
            descripcion = "Famoso por sus bosques comunales y alta tradición artesanal.";
            break;
        case "zacapa":
            nombre = "Zacapa";
            cabecera = "Zacapa";
            extension = "2,690 km²";
            poblacion = "Aprox. 245,000";
            clima = "Cálido / Seco";
            turistico = "Museo de Paleontología y Balnearios";
            descripcion = "Zona oriental conocida por su clima cálido y su famosa gastronomía.";
            break;
        default:
            descripcion = "Información en desarrollo.";
    }

    contenedor.style.display = 'block';
    contenedor.innerHTML = `
        <h3 style="margin-bottom: 0.5rem; color: #8b5a2b;">${nombre}</h3>
        <div class="res-item"><strong>Descripción:</strong> <span>${descripcion}</span></div>
        <div class="res-item"><strong>Cabecera:</strong> <span>${cabecera}</span></div>
        <div class="res-item"><strong>Extensión:</strong> <span>${extension}</span></div>
        <div class="res-item"><strong>Población:</strong> <span>${poblacion}</span></div>
        <div class="res-item"><strong>Clima:</strong> <span>${clima}</span></div>
        <div class="res-item"><strong>Lugar Turístico:</strong> <span>${turistico}</span></div>
    `;
});