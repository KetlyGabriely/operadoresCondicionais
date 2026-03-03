const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe qual é a sua idade: ", (idade) => {
    let num = Number(idade);

    if (num >= 18){
        console.log("Maior de idade!");
    } else {
        console.log("Menor de idade!");
    }

    rl.close();
})