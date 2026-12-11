/*  //  ARRAY DE USUARIOS  //
const usuarios = [
    {   name: "Pepe", job: "Programador"    },
    {   name: "Dani", job: "Programador"    }
];
*/

const usuario1 = {
    name: "Pepe",
    job: "Programador"
};

const usuario2 = {
    name: "Dani",
    job: "Programador"
};

const url = 'https://reqres.in/api/users';


enviarUsuario(usuario1);
enviarUsuario(usuario2);

function enviarUsuario (usuario) {
    fetch (url, {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(usuario)
    })
        .then(response =>{      // Obtencion de error
            if (!response.ok) throw new Error (`Error en la solicitud: ${response.status}`);
            return response.json();
        })
        .then(function (datos){ // Muestra de datos
            console.log('Respuesta del servidor: ', datos);
        })
        .catch(function (error){ // Muestra del error
            console.error('Error al hacer la conexion: ', error);
        });
}

/*  //  ENVIAR USUARIOS EN ARRAY  //
for ( let i = 0; i < usuarios.length; i++ ){
    fetch (url, {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json'
        },
        body: JSON.stringify(usuario1)
    })
        .then(response =>{      // Obtencion de error
            if (!response.ok) throw new Error ('Error en la solicitud: ${response.status}');
            return response.json();
        })
        .then(function (datos){ // Muestra de datos
            console.log('Respuesta del servidor: ', datos);
        })
        .catch(function (error){ // Muestra del error
            console.error('Error al hacer la conexion: ', error);
        });
}

*/



