

let numero = [];
let j = 5

for(let i = 0; i < 5; i++){
    let num = +prompt("Digite um numero");
    numero.push(num);
}

for(let i = 0; i < 5; i++){
    console.log(`O ${j}º número do vetor é ${numero[j]}`)
    j--
}