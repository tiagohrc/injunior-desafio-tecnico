const prompt = require('prompt-sync')();
const clientQueue = [];

//Função para mostrar a Fila
function showQueue() {
    console.log("---Fila de espera atual--- ");
    if (clientQueue.length !== 0) {
        clientQueue.forEach((client, index) => console.log(`${index + 1}º : ${client}`));
    } else {
        console.log("        Fila vazia");
    }
    console.log("----------------------------------");
}

//Função para adicionar cliente
function addClient() {
    const client = prompt("Digite o nome: ");
    clientQueue.push(client);
    console.log(`\nCliente "${client}" adicionado à fila.`);
}

//Função para atender cliente
function attendClient() {
    if (clientQueue.length > 0) {
        const attended = clientQueue.shift();
        console.log(`\nAtendendo cliente: ${attended}`);
    } else {
        console.log("\nNenhum cliente na fila para atender.");
    }
}

//Função para receber a opção do menu
function readMenuOption() {
    return Number(prompt("(1) Novo Cliente | (2) Atender Cliente | (3) Sair"));
}

//Função para fazer determinada tarefa de acordo com o que foi passado em readMenuOption
function menuOption(option) {
    switch (option) {
        case 1: addClient();    break;
        case 2: attendClient(); break;
        case 3: return false;
        default:
            console.log("Número inválido. Tente novamente.");
    }
    return true;
}

//Função Menu serve para realizar a lógica principal do programa. A partir dela é chamada as outras funções menores.
//Desse jeito facilita a manutenção do código.
function menu() {
    let running = true;
    while (running) {
        showQueue();
        const option = readMenuOption();
        running = handleMenuOption(option);
    }
    console.log("Saindo...");
}

console.log("----------------------------------");
console.log("BEM-VINDO A CENTRAL DE ATENDIMENTO");
console.log("----------------------------------");
menu();