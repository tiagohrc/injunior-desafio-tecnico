function compactarTexto(str) {
    let newStr = "";
    for (let index = 0; index < str.length; index++) {
        let count = 0;
        while (str[index] === str[index + 1]) {
            count++;
            index++;
        }
        
        newStr += count > 0 ? str[index] + String(count + 1) : str[index];
    }
    return newStr;
}

const string  = "hhhhkktt";
const string2 = "aaabbcccc";

console.log(compactarTexto(string));
console.log(compactarTexto(string2));