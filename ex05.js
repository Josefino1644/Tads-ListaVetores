
let frutas = ["banana", "goiaba" , "pitaia", "melancia", "maçã"]

let busca = prompt("Digite o nome de uma fruta")

let encontrado = false

for (let i = 0; i < frutas.length; i++) {
        if (frutas[i] === busca) {
        alert(`Fruta encontrada na posição ${i}`);
        encontrado = true;
    }
}

if (!encontrado) {
    alert("Fruta não encontrada");
}