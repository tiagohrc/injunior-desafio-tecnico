const prompt = require('prompt-sync')();

function analisarConsumo(arr, maxEconomicValue) {
    const arrStatus = [];

    for (const element of arr) {
        if (element < maxEconomicValue) {
            arrStatus.push("Econômico");
        } else if (element === maxEconomicValue) {
            arrStatus.push("No limite");
        } else {
            arrStatus.push("Alto Consumo");
        }
    }

    return arrStatus;
}

const arr = [35.2, 40.4, 146.6, 20.5, 95.7, 15.6, 23.6];

const parameterValue = Number(prompt("Digite o valor máximo de consumo para categoria Econômico: "));

if (isNaN(parameterValue)) {
    console.log("Valor inválido. Digite um número.");
} else {
    const status = analisarConsumo(arr, parameterValue);
    status.forEach((element, index) => console.log(`Aparelho ${index + 1}: ${element}`));
}