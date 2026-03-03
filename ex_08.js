const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe o primeiro número: ", (num1) => {
    rl.question("Informe o segundo número: ", (num2) => {
        rl.question("Informe a operação matemática: (+), (-), (/), (*): ", (operacao) => {
            let n1 = Number(num1);
            let n2 = Number(num2);
            let conta = String(operacao);

            if (conta == "+"){
                console.log("A soma dos números é " + (n1 + n2))
            }
            else if (conta == "-"){
                console.log("A subtração dos números é " + (n1 - n2))
            }
            else if (conta == "/"){
                console.log("A divisão dos números é " + (n1 / n2))
            }
            else if (conta == "*"){
                console.log("A multiplicação dos números é " + (n1 * n2))
            } else {
                console.log("Inválido! Informe uma operação válida.")
            }

            rl.close();
        })
    })
})