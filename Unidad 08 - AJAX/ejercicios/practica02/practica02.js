// Seleccionamos los elementos del HTML
const inputId = document.getElementById('productoId');
const btnBuscar = document.getElementById('btnBuscar');
const resultadoGet = document.getElementById('resultadoGet');
const resultadoPost = document.getElementById('resultadoPost');
const statusP = document.getElementById('status');

// Escuchamos el clic del botón
btnBuscar.addEventListener('click', function () {
    const id = inputId.value.trim();

    // Limpiamos los resultados de búsquedas anteriores
    resultadoGet.innerHTML = '';
    resultadoPost.textContent = '';
    statusP.textContent = '';

    // 1. PETICIÓN GET a dummyjson
    fetch('https://dummyjson.com/products/' + id)
        .then(function (response) {
            // Si el producto no existe (404) u ocurre otro error HTTP
            if (!response.ok) {
                statusP.textContent = response.status; // Mostramos el 404 en pantalla
                throw new Error('Error HTTP: ' + response.status);
            }
            return response.json();
        })
        .then(function (producto) {
            // Mostramos en pantalla id, title y price del GET
            resultadoGet.innerHTML =
                '<p><strong>ID:</strong> ' + producto.id + '</p>' +
                '<p><strong>Título:</strong> ' + producto.title + '</p>' +
                '<p><strong>Precio:</strong> ' + producto.price + ' €</p>';

            // Preparamos el objeto que exige el enunciado para el POST
            const datosAEnviar = {
                id: producto.id,
                title: producto.title,
                price: producto.price
            };

            // 2. PETICIÓN POST a httpbin encadenada con return
            return fetch('https://httpbin.org/post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datosAEnviar)
            });
        })
        .then(function (responsePost) {
            if (!responsePost.ok) {
                statusP.textContent = responsePost.status;
                throw new Error('Error en el POST: ' + responsePost.status);
            }
            return responsePost.json();
        })
        .then(function (datosPost) {
            // httpbin devuelve lo enviado dentro de la propiedad "json"
            resultadoPost.textContent = 'Título devuelto por POST: ' + datosPost.json.title;

            // 3. STATUS: Si todo ha ido bien, mostramos 200
            statusP.textContent = '200';
        })
        .catch(function (error) {
            console.error('Se produjo un error en el proceso:', error);
            resultadoGet.textContent = 'No se pudo obtener el producto.';
        });
});