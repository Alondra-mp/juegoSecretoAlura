let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElementos(elemento, texto) {
    let titulo = document.querySelector(elemento);
    titulo.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intentos);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElementos('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {

        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElementos('p', 'El número secreto es menor');
        } else {
            asignarTextoElementos('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }

    return;
}

function generarNumSecreto(params) {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);


    //si ya sorteamos todos los numero, reibniciamos el juego
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElementos('p', 'Ya se sortearon todos los numeros');
    } else {
        //si el numero proporciano esta en la lista

        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }


}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function condicionesInciales() {
    asignarTextoElementos('h1', 'Juegodel numero secreto');
    asignarTextoElementos('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar la caja 
    limpiarCaja();

    //indicar mensaje de intervalos de numeros 
    //Generar numero aleatorio 
    //inicializar el num de intentos
    condicionesInciales();

    //desabilitar intentos 
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesInciales();
