alert("Boas vindas!");
let nome = "Lua";
let nomeUsuario = prompt("Digite seu nome de usuário:");
let idade = 25;
let numeroVendas = 50;
let saldoDisponivel = 1000.50;

if (!nomeUsuario || !idade || !numeroVendas || !saldoDisponivel) {
    alert("Erro, preencha todos os campos corretamente!");
} else {
    alert(`Nome: ${nomeUsuario}`);
    alert(`Idade: ${idade}`);
    alert(`Número de vendas: ${numeroVendas}`);
    alert(`Saldo disponível: ${saldoDisponivel}`);
}