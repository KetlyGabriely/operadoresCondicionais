const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe o valor do saldo de sua conta bancária: ", (saldo) =>{
    let n1 = Number(saldo);
    
    if (n1> 0){
        console.log("Saldo positivo!")
    } else{
        console.log("Saldo negativo!")
    }

    rl.close();
})