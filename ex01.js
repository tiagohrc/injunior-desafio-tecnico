const prompt = require('prompt-sync')();

let valor = prompt("Digite um valor em reais: ");

//Convertendo de real -> euro
const valorEuro = valor/6.10;
//Convertendo de real -> dolar
const valorDolar = valor/5.70;

console.log("Valor inserido pelo usuário em Reais: R$"+valor);
console.log("Valor convertido para Euro: €"+valorEuro.toFixed(2));
console.log("Valor convertido para Dólar: $"+valorDolar.toFixed(2));