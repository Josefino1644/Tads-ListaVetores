let vetor =[1,4,4,7,3,5,3,5]
let vetorSRep = []

for (let i = 0; i < vetor.length; i++) {

    if(!vetorSRep.includes(vetor[i])){
        vetorSRep.push(vetor[i])
    }
    
}

alert("O vetor sem respetições é:" +vetorSRep)

