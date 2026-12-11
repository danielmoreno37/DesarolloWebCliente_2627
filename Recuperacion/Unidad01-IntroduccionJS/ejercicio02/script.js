let frase = prompt("Introduce una frase");

alert( "La frase tiene un total de " + contadorA(frase) + " 'a' "  + " \n" + reproduceCadena(frase)) ;

function reproduceCadena(frase){
    let fraseArry = [...frase.toLowerCase()];
    let result = "";

    for (let i = 0; i < fraseArry.length; i++){
        if (i == (fraseArry.length - 1)){
            result = result + fraseArry[i];
        } 
        else {
            result = result + fraseArry[i] + " - ";        
        } 
    }

    return result;
}

function contadorA (frase){
    let fraseArry = [...frase.toLowerCase()]
    let contA = 0;
    for (let i = 0; i < fraseArry.length; i++){
        if ( fraseArry[i] == 'a' ) contA++;        
    }
    return contA;
}
