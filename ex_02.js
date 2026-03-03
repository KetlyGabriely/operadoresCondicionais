const readline = require ('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Informe a temperatura atual em graus Celsius: ", (temp) =>{
    let temperatura = Number(temp);

    if (temperatura >= 31){
        console.log(temperatura + "°C - Quente!")
    }
    else if(temperatura >= 16){
        console.log(temperatura + "°C - Agradável!")
    } else{
        console.log(temperatura + "°C - Frio!")
    }
    rl.close();
})