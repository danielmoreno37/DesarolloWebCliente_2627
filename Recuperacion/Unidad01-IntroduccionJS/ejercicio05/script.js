// Se seleccionan todos los botones del documento
const botones = document.querySelectorAll("button");

for (let i = 0; i < botones.length; i++){
    botones[i].addEventListener("click", function (evento) {
        const idBoton = evento.target.id;
        console.log("Se ha pulsado el boton con id: ", idBoton);
        cambiaColorFondo(idBoton);
    });
}

function cambiaColorFondo (color){
    switch (color) {
        case "r" : document.body.style.backgroundColor = '#FF0000'; break;
        case "v" : document.body.style.backgroundColor = '#00FF00'; break;
        case "a" : document.body.style.backgroundColor = '#0000FF'; break;
        default: 
            document.body.style.backgroundColor = '#0000FF';
            console.log("ERROR! - Color no asignado");
    }
}