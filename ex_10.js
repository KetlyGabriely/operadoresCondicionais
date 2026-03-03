const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("MENU: 1 - Pizza; 2 - Hambúrguer; 3 - Salada. Escolha uma opção: ", (comida) => {
    let opcao = Number(comida);

    switch (opcao){
        case 1:
            console.log("Pizza");
            break;
        case 2:
            console.log("Hambúrguer");
            break;
        case 3:
            console.log("Salada");
            break;
        default:
            console.log("Informe uma opção válida.");
            break;
    }

    rl.close();
})