alert('Boas vindas ao jogo do número secreto');
let numeroSecreto = 42;
while (true) { 
    let chute = prompt('Escolha um número entre 1 e 10');
    if (chute == numeroSecreto) {
        console.log('Isso ai! Você descobriu o número secreto (5)');
        break;
    }
    else if (chute > numeroSecreto) {
        console.log('O número secreto é menor que ' + chute);
    }
    else {
        console.log('O número secreto é maior que ' + chute);
    }
}
