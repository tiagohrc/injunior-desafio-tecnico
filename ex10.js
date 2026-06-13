const prompt = require('prompt-sync')();

const time = [];

//Função para add jogador
function adicionarJogador(time, nome, idade, posicao, pontuacao) {
    const jogador = { name: nome, age: idade, position: posicao, score: pontuacao };
    time.push(jogador);
}

//Função para buscar por posição
function buscarPorPosicao(time, posicao) {
    const resultByPosition = [];

    for (const jogador of time) {
        if (jogador.position === posicao) {
            resultByPosition.push(jogador.name);
        }
    }

    if (resultByPosition.length === 0) {
        console.log("Não há jogadores listados nessa posição.");
    } else {
        console.log(`Jogadores na posição "${posicao}": ${resultByPosition.join(", ")}`);
    }
}

//Função para listar o time
function listarTime(time) {
    if (time.length === 0) {
        console.log("Nenhum jogador cadastrado.");
        return;
    }
    for (const jogador of time) {
        console.log(`${jogador.position}: ${jogador.name} | Idade: ${jogador.age} | Pontuação: ${jogador.score}`);
    }
}

//Função paraa calcular media
function calcularPontuacaoMedia(time) {
    if (time.length === 0) {
        console.log("Nenhum jogador cadastrado.");
        return;
    }
    let media = 0;
    for (const jogador of time) {
        media += jogador.score;
    }
    media = media / time.length;
    console.log(`Pontuação média do time: ${media.toFixed(2)}`);
}

//Função para a retornar a entrada do menu
function readMenuOption() {
    return Number(prompt("(1) Adicionar Jogador | (2) Buscar por posição | (3) Listar time | (4) Calcular pontuação média | (5) Sair: "));
}

//Função para fazer determinada tarefa de acordo com o que foi passado em readMenuOption
function menuOption(option) {
    switch (option) {
        case 1:
            const nome     = prompt("Nome: ");
            const idade    = Number(prompt("Idade: "));
            const posicao  = prompt("Posição: ");
            const pontuacao = Number(prompt("Pontuação: "));
            adicionarJogador(time, nome, idade, posicao, pontuacao);
            break;
        case 2:
            const posicaoBusca = prompt("Digite a posição: ");
            buscarPorPosicao(time, posicaoBusca);
            break;
        case 3:
            listarTime(time);
            break;
        case 4:
            calcularPontuacaoMedia(time);
            break;
        case 5:
            return true;
        default:
            console.log("Número inválido. Tente novamente.");
    }
    return false;
}

//Função Menu serve para realizar a lógica principal do programa. A partir dela é chamada as outras funções menores.
//Desse jeito facilita a manutenção do código.
function menu() {
    let exit = false;
    while (!exit) {
        const option = readMenuOption();
        exit = handleMenuOption(option);
    }
    console.log("Saindo...");
}

menu();