const inputApiKey = document.getElementById('apiKey');
const btnCargar = document.getElementById('btnCargar');
const divFormulario = document.getElementById('formulario');
const mensaje = document.getElementById('mensaje');
const contenedorMapa = document.getElementById('contenedor-mapa');

btnCargar.addEventListener('click', function () {
    const apiKey = inputApiKey.value.trim();

    if (!apiKey) {
        mensaje.textContent = 'Por favor, introduce tu API Key.';
        return;
    }

    mensaje.textContent = 'Cargando mapa...';

    // 1. Primera petición GET enviando la API Key como parámetro en la URL
    const url = 'https://opendata.aemet.es/opendata/api/mapasygraficos/analisis?api_key=' + encodeURIComponent(apiKey);

    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Error en la petición inicial: ' + response.status);
            }
            return response.json();
        })
        .then(function (respuestaJson) {
            // Comprobamos si AEMET devolvió estado 200 interno y la URL en "datos"
            if (respuestaJson.estado !== 200 || !respuestaJson.datos) {
                throw new Error(respuestaJson.descripcion || 'API Key inválida o datos no disponibles');
            }

            // 2. Segunda petición GET a la URL que viene dentro de la propiedad "datos"
            return fetch(respuestaJson.datos);
        })
        .then(function (responseImagen) {
            if (!responseImagen.ok) {
                throw new Error('Error al descargar la imagen del mapa: ' + responseImagen.status);
            }
            // Como la respuesta es una imagen (no un JSON), usamos .blob()
            return responseImagen.blob();
        })
        .then(function (imagenBlob) {
            // Quitamos los controles de formulario tal como pide el enunciado
            divFormulario.style.display = 'none';
            mensaje.textContent = '';

            // Creamos una URL temporal para la imagen descargada y la pintamos
            const urlImagen = URL.createObjectURL(imagenBlob);
            const img = document.createElement('img');
            img.src = urlImagen;
            img.alt = 'Mapa meteorológico de análisis AEMET';

            contenedorMapa.appendChild(img);
        })
        .catch(function (error) {
            console.error('Error con la API de AEMET:', error);
            mensaje.textContent = 'Error al obtener el mapa: ' + error.message;
        });
});