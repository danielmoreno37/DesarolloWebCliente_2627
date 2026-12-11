// Llamada a fetch con url
fetch('https://reqres.in/api/users?ppage=1')
    .then(response => {
        if (!response.ok){
            throw new Error ('Error en la solicitud: ${responsde.status}');
        }
        return response.json();
    })
    .then(data => {
        console.log('Lista de usuarios obtenida:', data);
    })
    .catch(error => {
        console.error('Ha habido un problema con la conexión del fetch: ', error)
    })