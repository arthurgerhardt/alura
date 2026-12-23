print("Numero secreto!")
numeroSecreto = 42
while True:
    chute = int(input("Digite um numero: "))
    if chute == numeroSecreto:
        print("Você acertou!")
    elif chute > numeroSecreto:
        print("O número secreto é menor que " + str(chute))
    else:
        print("O número secreto é maior que " + str(chute))
    
    