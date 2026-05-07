// function verificarPar() {
//     let entrada = prompt("Digite um número: ");
//     numero = parseInt(entrada);

//     if (isNaN(numero)) {
//         alert('Digite um número válido');
//         return;
//     }
//     if(numero % 2 === 0) {
//         alert(numero + "é par.");
//     } else{
//         alert(numero + "é impar.");
//     }
//     verificarPar();
//     verificarPar();
// }


// resultado = 0 
// num1 = parseInt(prompt('Insira o primiero número: '))
// num2 = parseInt(prompt('Insira o segundo número: '))

// function somar(n1, n2){
//     resultado = n1 + n2;
// }
// function sub(n1,n2){
//     resultado = n1 - n2
// }

// function mostrar(mensagem){
//     alert(`O resultado é ${mensagem}`);
// }

// somar(num1,num2);
// mostrar(resultado);

let num1 = parseInt(prompt('Digite um número: '))
let num2 = parseInt(prompt('Digite um número: '))
let op = prompt('Escolha a operação: \n+ \n- \n* \n/');

function calcular(num1, num2, op){
    if(op == '+'){
        return num1 + num2;
    }
    else if(op == '-'){
        return num1 - num2;
    }
    else if(op == '*'){
        return num1 * num2;
    }
    else if(op == '/'){
        return num1 / num2;
    }
    else{
        return 0;
    }
}

alert(calcular(num1, num2, op));
