const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe o número referente ao dia da semana: ", (dia) =>{
    let diaSemana = Number(dia);

    if(diaSemana == 1 || diaSemana == 7){
        console.log("É fim de semana!")
    } else{
        console.log("Não é fim de semana!")
    }

    rl.close();

})