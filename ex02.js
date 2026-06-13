const prompt = require('prompt-sync')();

//Armazena o valor de a,b,c nas respectivas variáveis utilizando o delimitador de espaçamento
// e em seguida transformando cada um deles em um número
let [a,b,c] = prompt("Digite os coeficientes de a, b, c da equação quadrática: ").split(' ').map(Number);


const delta = (b*b) - (4*a*c);


if (delta > 0) {
    let raiz = (-b+Math.sqrt(delta))/2*a;
    let raiz2 = (-b-Math.sqrt(delta))/2*a;

    console.log("Possui duas raízes reais");
    console.log("Raizes: "+raiz+" e "+raiz2)
} 
else if(delta == 0) {
    raiz = -b/(2*a);
    console.log("Possui apenas uma raiz: "+raiz);
} else {
    console.log("Não possui raiz real");
}

