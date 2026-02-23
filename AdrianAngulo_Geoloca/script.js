// Inicializar el mapa en Burgos
var map = L.map('map').setView([40.12277905105154, -3.7901713761708353], 6);
var marker = L.marker([43.378855931726044, -4.610675172345915]).addTo(map)
    .bindPopup('<b>Tresgrandas</b><br>')
    .openPopup();

// Añadir la capa de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Base de datos local de monumentos
var monumentos = {
    "Catedral de Burgos": {
        lat: 42.340919504376586, lon: -3.70445486526624,
        descripcion: "La Catedral de Burgos es una obra maestra del gótico español y Patrimonio de la Humanidad por la UNESCO."
    },
    "catedral de burgos": {
        lat: 42.340919504376586, lon: -3.70445486526624,
        descripcion: "La Catedral de Burgos es una obra maestra del gótico español y Patrimonio de la Humanidad por la UNESCO."
    },
    "Acueducto de Segovia": {
        lat: 40.94812852760809, lon: -4.117874142310812,
        descripcion: "El Acueducto de Segovia es una obra maestra de la ingeniería romana con más de 2.000 años de historia."
    },
    "Catedral de Palencia": {
        lat:42.01111, lon:-4.53694,
        descripcion:"La Catedral de Palencia, conocida como “la Bella Desconocida”, es una gran catedral gótica del siglo XIV con una importante cripta románica."
    },
    "Catedral de León":{
        lat: 42.599604119211705, lon:-4.723425503098858,
        descripcion: "La Catedral de León, joya del gótico español del siglo XIII, destaca por sus enormes vidrieras medievales que llenan el interior de luz."
    },
    "Catedral de Valladolid":{
        lat:41.652883931559714, lon:-4.723425503098858,
        descripcion:"La Catedral de Valladolid, catedral renacentista diseñada por Juan de Herrera en el siglo XVI, inacabada y de grandes proporciones."
    },
    "Catedral de Zamora": {
        lat:41.49926845283434, lon:-5.754458587763549,
        descripcion:"La Catedral de Zamora, catedral románica del siglo XII, famosa por su cimborrio de influencia bizantin"
    },
    "Universidad de Salamanca": {
        lat:40.961483405454786, lon:-5.6669036454554735,
        descripcion:"La Universidad de Salamanca, fundada en 1218, es una de las universidades más antiguas de Europa y famosa por su fachada plateresca."
    },
    "Iglesia de Santo Domingo": {
        lat: 41.766842824985986, lon: -2.466812520283083,
        descripcion:"La Iglesia de Santo Domingo, iglesia románica del siglo XII, famosa por su portada con relieves escultóricos del Nuevo Testamento."
    },
    "Catedral de Ávila": {
        lat:40.65624714353386,  lon:-4.697684618479503,
        descripcion:"La Catedral de Ávila, una de las primeras catedrales góticas de España, integrada en la muralla y construida entre los siglos XII y XIV."
    }
};

function searchLocation() {
    var address = document.getElementById('address').value.trim();

    if (address === "") {
        alert("Por favor, introduce una dirección.");
        return;
    }

    // Si la ubicación está en la base de datos, usamos sus coordenadas y descripción
    if (monumentos[address]) {
        var monumento = monumentos[address];

        map.setView([monumento.lat, monumento.lon], 15);

        L.marker([monumento.lat, monumento.lon]).addTo(map)
            .bindPopup(`<b>${address}</b><br>${monumento.descripcion}`)
            .openPopup();

        document.getElementById('info').innerHTML = `<h3>${address}</h3><p>${monumento.descripcion}</p>`;

    } else {
        // Si no está en la base de datos, buscamos en OpenStreetMap
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${address}`)
            .then(response => response.json())
            .then(data => {
                if (data.length > 0) {
                    var lat = parseFloat(data[0].lat);
                    var lon = parseFloat(data[0].lon);

                    map.setView([lat, lon], 15);

                    L.marker([lat, lon]).addTo(map)
                        .bindPopup(`<b>${address}</b><br>Ubicación encontrada, pero no tenemos información detallada.`)
                        .openPopup();

                    document.getElementById('info').innerHTML = `<h3>${address}</h3><p>No hay información disponible sobre este lugar.</p>`;
                } else {
                    alert('Ubicación no encontrada.');
                }
            })
            .catch(error => {
                console.error("Error en la búsqueda:", error);
                alert("Hubo un problema con la búsqueda.");
            });
    }
}

