let colorFondo = "";
let cond;

do {
    colorFondo =    prompt("Elige un color de fondo \
                    (R) rojo \
                    (V) para verde \
                    (A) para azul");    

    cond = verificaFondo(colorFondo.toLowerCase());
    if (!cond) alert ("Error! Introduce un color Valido");
    
} while (!cond);

cambiaColorFondo(colorFondo.toLowerCase());

function verificaFondo (color) {
    let cond = false;
    switch (color) {
        case "r" : cond = true; break;
        case "v" : cond = true; break;
        case "a" : cond = true; break;
        default: cond = false;
        
    }
    return cond;
}

function cambiaColorFondo (color){
    switch (color) {
        case "r" : document.body.style.backgroundColor = '#FF0000'; break;
        case "v" : document.body.style.backgroundColor = '#00FF00'; break;
        case "a" : document.body.style.backgroundColor = '#0000FF'; break;
        
    }
}

