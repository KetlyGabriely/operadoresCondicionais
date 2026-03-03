const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informa o número do dia da semana (1 - 7): ", (num) =>{
    let dia = Number(num);

    if(dia == 1){
         console.log("Domingo");
    }
    else if(dia == 2){
        console.log("Segunda-Feira");
    }
    else if(dia == 3){
         console.log("Terça-Feira");
    }
    else if(dia == 4){
         console.log("Quarta-Feira");
    }
    else if(dia == 5){
        console.log("Quinta-Feira");
    }
    else if(dia == 6){
        console.log("Sexta-Feira");
    }
    else if(dia == 7){
        console.log("Sábado");
    } else{
        console.log("Inválido. Informe um número entre 1 e 7.");
    }

    rl.close();

})