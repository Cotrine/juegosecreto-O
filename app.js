let numeroSecreto;

let intentos;
let listanumeroSorteados = [];
let numeroMaximo = 10 ;
function asignarTextoElemento(elemento, texto)
{
    let elementoHTML= document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
function verificarIntento() 
{
    let NumeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log(typeof(NumeroDeUsuario))
    //console.log(numeroSecreto);
    //console.log(typeof(numeroSecreto))
    //console.log(NumeroDeUsuario);
    console.log(NumeroDeUsuario ===numeroSecreto);
    console.log(intentos);
    if (NumeroDeUsuario==numeroSecreto)
    {
        asignarTextoElemento('p',`acertaste el número en ${intentos} ${(intentos === 1 ) ? 'vez' :'veces'}` );
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else {
        //el usuario no acertó 
        if (NumeroDeUsuario > numeroSecreto)
        {
            asignarTextoElemento('p','el numero secreto es menor')
        }else{
            asignarTextoElemento('p','el numero secreto es mayor')
        }
        intentos++;
        limpiarcaja();
    }
    return;
}
function limpiarcaja()
{
    let valorcaja = document.querySelector('#valorUsuario');
    valorcaja.value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado= Math.floor(Math.random()*numeroMaximo)+1;
    //si el numero generado esta incluido en la lista 
    console.log(numeroGenerado);
    console.log(listanumeroSorteados);
    // si ya sorteamos todos los numeros 
    if (listanumeroSorteados.length ==  numeroMaximo)
    {
        asignarTextoElemento('p','ya se sortearon todos numeros posibles crack');
    } else
    {
        if (listanumeroSorteados.includes(numeroGenerado))
            {
        
                return generarNumeroSecreto();
            }else{
                listanumeroSorteados.push(numeroGenerado);
                return numeroGenerado;
            }
    }
    
}

function condicionesiniciales()
{
    asignarTextoElemento('h1','juego del numero secreto');
    asignarTextoElemento('p',`indica un número del 1 al `);
    numeroSecreto =  generarNumeroSecreto();
    intentos=1;
}
function reiniciarJuego() {
    //limpiar caja
    limpiarcaja();
    //indicar mensaje de intervalo de numero
    //generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesiniciales();
    // deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');

    
}
condicionesiniciales();


