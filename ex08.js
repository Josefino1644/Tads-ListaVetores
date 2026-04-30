let numero = [];
let quant

for(let i = 0; i < 1; i++){
    let num = +prompt("Digite um numero base");
    numero.push(num);
}

quant = +prompt("Quantidade de multiplos desejados")

for (let i = 2; i <= quant; i++) {

    let calc = numero[0]*i
    numero.push(calc)

}

alert("O resultado foi "+numero)