//Richiesta dei due input
const word1 = prompt("Inserisci la prima parola: ")
const word2 = prompt("Inserisci la seconda parola: ")

//Confronto della lunghezza e stampa
if (word1.length > word2.length){
    
    console.log(word2, word1)
    }else if(word2.length > word1.length){
    console.log(word1, word2)

    }else 
        console.log('le parole hanno la stessa lunghezza');
        