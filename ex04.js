const prompt = require('prompt-sync')();

function isPalindromo(str) {
    if(str.length < 1) {
        return false;
    }

    str.trim().replaceAll(" ","").toLowerCase();

    // Um ponteiro "start" que começa no inicio da string
    let start = 0;
    
    // Um ponteiro "end" que começa no fim da string
    let end = str.length-1;

    //Verifica se os caracteres são iguais enquanto os ponteiros não se cruzarem
    while(start < end) {
        if(str[start] != str[end]) {
            return false;
        }
        start++;
        end--;
    }
    
    return true;
}

let str = prompt("Digite uma frase: ");

if(isPalindromo(str)) {
    console.log("É PALINDROMO");
} else {
    console.log("NÃO É PALINDROMO");
}


