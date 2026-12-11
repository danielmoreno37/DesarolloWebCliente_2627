const url = 'https://randomuser.me/api/';

const divUsuario = document.getElementById('usuario')

fetch (url)
    .then (response =>{
        if ( !response.ok ){
            throw new Error('Error en la solicitud: ' + response.status);
        }
        return response.json();
    })
    .then(function (datos){
        const usuario = datos.results[0];
        
        const img = document.createElement('img');
        img.src = usuario.picture.large;
        divUsuario.appendChild(img);

        const pNombre = document.createElement('p');
        pNombre.textContent = usuario.name.first + ' ' + usuario.name.last;
        divUsuario.appendChild(pNombre);

        const pEmail = document.createElement('p');
        pEmail.textContent = 'Email: ';
        
        const aEmail = document.createElement('a');
        aEmail.href = 'mailto:' + usuario.email;
        aEmail.textContent = usuario.email;

        pEmail.appendChild(aEmail);
        divUsuario.appendChild(pEmail);

        const pDireccion = document.createElement('p');
        pDireccion.textContent = usuario.location.street.number + ' ' + usuario.location.street.name;
        divUsuario.appendChild(pDireccion);

        const pCiudad = document.createElement('p');
        pCiudad.textContent = usuario.location.city + ' (' + usuario.location.state.toUpperCase() + ')'
        divUsuario.appendChild(pCiudad);
    })
    .catch (function (error){
        console.error ('Error al cargar los usuarios: ' + error);
        divUsuario.textContent = 'Error al cargar los datos';
    }) 
