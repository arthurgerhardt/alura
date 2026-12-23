// Praticando programação em JavaScript
// Condicionais e loops
// Autenticando usuários
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite seu nome: ", (nome) => {
    rl.question("Digite o nome de usuário: ", (usuario) => {
        if (nome === usuario) {
            console.log("Bem-vindo, " + nome + "!");
        } else {
            console.log("Nome de usuário incorreto.");
        }

        rl.close();
    });
});