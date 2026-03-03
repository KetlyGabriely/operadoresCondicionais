const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Informe o primeiro número: ", (num1) => {
    rl.question("Informe o segundo número: ", (num2) => {
        let n1 = Number(num1);
        let n2 = Number(num2);

        if (n1 > n2){
            console.log("O primeiro número é maior. " + n1 + " é maior que " + n2)
        }
        else if (n1 < n2){
            console.log("O segundo número é maior. " + n2 + " é maior que " + n1)
        } else {
            console.log("Os números são iguais.")
        }

        rl.close();
    })
})