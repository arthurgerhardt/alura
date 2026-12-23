alert('Boas vindas ao jogo do número secreto');
alert('Feliz natal para todos!');

let numeroSecreto = 5;
let nome = prompt('Digite seu nome:');

while (true) {
    let chute = prompt('Escolha um número entre 1 e 10');
    chute = Number(chute);

    if (Number.isNaN(chute) || chute < 1 || chute > 10) {
        alert('Digite um número válido entre 1 e 10');
        continue;
    }

    if (chute === numeroSecreto) {
        alert('Parabéns! ' + nome + ' Você acertou o número secreto!');
        console.log('Isso aí! ' + nome + ' Você descobriu o número secreto (' + numeroSecreto + ')!');
        break;
    } else if (chute > numeroSecreto) {
        alert('Ops, você errou. O número secreto é menor que ' + chute);
        console.log('Ops, você errou. O número secreto é menor que ' + chute);
    } else {
        alert('Ops, você errou. O número secreto é maior que ' + chute);
        console.log('Ops, você errou. O número secreto é maior que ' + chute);
    }
}

// Fim do jogo

