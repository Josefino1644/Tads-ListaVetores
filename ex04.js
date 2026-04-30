
let numero = [];

for(let i = 0; i < 10; i++){
    let num = +prompt("Digite um numero");
    numero.push(num);
}

let pares = []

for(let i = 0; i < 10; i++){

    if(numero[i] % 2 == 0){
        pares.push(numero[i])
    }
}

alert("Os números pares foram "+pares)