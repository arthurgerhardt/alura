def saudacao(nome):
    print(f"Olá, {nome}! Seja bem-vindo(a) ao jogo de adivinhação.")
    print("Feliz natal para todos!")

nome = input("Digite seu nome: ")
saudacao(nome)

print("Numero secreto!")
numeroSecreto = 5
while True:
    chute = int(input("Digite um numero: "))
    if chute == numeroSecreto:
        print(f" {nome}, você acertou!")
        break
    elif chute > numeroSecreto:
        print(f"O número secreto é menor que {chute}")
    else:
        print(f"O número secreto é maior que {chute}")


# Fim do jogo