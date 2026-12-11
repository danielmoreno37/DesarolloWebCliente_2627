const formulario = document.getElementById("formularioNumMay");

formulario.addEventListener('submit', function(event) {

    event.preventDefault();

    let num1 = Number( document.getElementById("num1").value );
    let num2 = Number( document.getElementById("num2").value );
    let num3 = Number( document.getElementById("num3").value );

    console.log("n1:" + num1);
    console.log("n2:" + num2);
    console.log("n3:" + num3);


    let numeros = [];

    numeros.push(num1, num2, num3);
    
    let numMay = 0;
    for (let i = 0; i < numeros.length; i++){
        if (numeros[i] > numMay) numMay = numeros[i];
    }



    const div = document.createElement("p");
    div.textContent = "El numero mayor es " + numMay;
    document.body.appendChild(div);



});



