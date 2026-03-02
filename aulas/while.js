/* while(condição){
    bloco de código
}; */
let numeroSecreto = 8;
let numeroAleatorio = 0;
let contador = 0;

while (numeroSecreto !== numeroAleatorio) {
    numeroAleatorio = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    contador++;
}

console.log(`adivinhou em ${contador} tentativas`);
/* 
do{
    // bloco de código
}while(condição) 
*/

let numeroRandom;

do {
    numeroRandom = Math.floor(Math.random() * (50 - 1 + 1) + 1);
} while (numeroRandom % 2 !== 0);

console.log(numeroRandom);

// 0 1 2 3 4 5 6 7 
// ["P","a","p","a","g","a","i","o"]
/* for(i=0; i<palavra.lenght; i++){
    console.log(palavra[i]);
} */