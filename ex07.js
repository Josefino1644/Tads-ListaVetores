let notas = [];
let soma  = 0
let mediaGeral = 0
let cont = 0 

for(let i = 0; i < 5; i++){
    let n = +prompt("Digite um numero");
    notas.push(n);
}

for(let i = 0; i < 5; i++){

    soma = soma + notas[i]

}

mediaGeral = soma/5

for (let i = 0; i < 5; i++) {

    if(notas[i]>mediaGeral){
        cont++
    }

}

alert(`A média geral foi de ${mediaGeral} e ${cont} aluno(s) está acima da média geral`)