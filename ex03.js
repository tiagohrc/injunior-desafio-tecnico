const prompt = require('prompt-sync')();

//Função para calcular o Fatorial
function fatorial(num) {
    if(num <= 1) {
        return 1;
    }

    return num *fatorial(num-1);
}

//Função para perguntar ao usuário se ele deseja calcular outro Fatorial
function repeat() {
    let repeat = prompt("Deseja calcular outro fatorial? ");
    while(repeat.toUpperCase() !== 'N' && repeat.toUpperCase() !== 'S') {
        console.log("Entrada inválida!");
        repeat = prompt("Deseja calcular outro fatorial? (S) ou (s) para SIM e (N) ou (n) para NÃO ");
    }

    if(repeat.toUpperCase() == "S") {
        return true;
    }

    return false;
}

//Função para entrada de dados do usuário
function input() {
    let input = prompt("Digite um número: ");
    let inputNumber = Number(input)
    //Verifica se a entrada é é um número, se o número é positivo ou se é vazia
    while(isNaN(inputNumber) || inputNumber < 0 || input.trim() === "") {
        input = prompt("Somente números positivos: ");
    }
    console.log("Fatorial de "+ input+" é: "+fatorial(input));
    
}

input();
let rep = repeat();
while(rep) {
    input();
    rep = repeat();
}


