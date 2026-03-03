const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe um número: ", (num) => {
    let n1 = Number(num);

    if (n1 > 0){
        console.log("O número é positivo!")
    }
    else if (n1 < 0){
        console.log("o número é negativo.")
    }
    else{
        console.log("O número é igual a zero.")
    }
    
    rl.close();
})