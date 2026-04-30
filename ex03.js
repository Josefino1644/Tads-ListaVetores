
let numero = [];

for(let i = 0; i < 5; i++){
    let num = +prompt("Digite um numero");
    numero.push(num);
}

let maior = numero[0]
let menor = numero[0]

for(let i = 1; i < 5; i++){

    if(numero[i] > maior){
        maior = numero[i]
    }
    if(numero[i] < menor){
        menor = numero[i]
    }

}

alert(`O maior número é: ${maior} e o menor é: ${menor}`)