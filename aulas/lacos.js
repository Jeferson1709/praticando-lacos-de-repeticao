/* for (inicialização ; condição ; atualização) {
}*/
const numero = 5;
for (let i = 1; i <= 10; i++) {
  const resultado = numero * i;
  console.log(`${numero}X${i} = ${resultado}`);
}

// Laço inifinito       Xi++
for (let i = 1; i <= 10;) {
  const resultado = numero * i;
  console.log(`${numero}X${i} = ${resultado}\n`);
}
for (let i = 1; i >= 0; i++) {
  const resultado = numero * i;
  console.log(`${numero}X${i} = ${resultado}\n`);
}

// Utilizando Break
for (let contador = 1; contador <= 50; contador++) {
    const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    if (numero === 15) {
        console.log(`${numero} em ${contador} tentativas`);
        break;
    }
}


// Utilizando continue
let contador = 0;

for (let i = 1; i <= 20; i++) {
    const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    if (numero % 5 === 0) {
        continue;
    }
    contador++;
}
console.log('contador', contador);

