// Importar la url
const url = 'https://reqres.in/api/users?page=1';

// Seleccionar el elemento ul del html
const listaUl = document.getElementById('list-usuarios');
const estado = document.getElementById('estado');

fetch(url)
    .then(response =>{
        if (!response.ok) {
            throw new Error('Error en la solcitud: ${response.status}');
        } 
        return response.json();
    })
    .then(datos => {
        // Guardamos data en usuarios
        const usuarios = datos.data;
        for (let i = 0; i < usuarios.length; i++){
            const itemLi = document.createElement('li');

            itemLi.textContent = usuarios[i].first_name + ' - ' + usuarios[i].email;

            listaUl.appendChild(itemLi);
        }
        estado.textContent = 'Operación exitosa';
    })
    .catch(function (error){
        console.error('Error al cargar los usuarios: ' , error);
        estado.textContent = 'Error al cargar los datos';
    });


