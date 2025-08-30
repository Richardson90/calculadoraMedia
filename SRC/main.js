const readline = require('readline');

// Interface readline
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const pergunta = (texto) => new Promise((resolve) => rl.question(texto, resolve));

(async () => {
  // Pergunta quantidade de notas
  const quantidadeNotas = parseInt(await pergunta('Digite a quantidade de notas, do ano letivo, entre 1 e 6: '), 10);

  if (!quantidadeNotas || quantidadeNotas < 1 || quantidadeNotas > 6) {
    console.log('Quantidade inválida! Digite, a quantidade de notas, entre 1 e 6.');
    rl.close();
    return;
  }

  const notas = [];

  // Coleta as notas
  for (let i = 1; i <= quantidadeNotas; i++) {
    let valor;
    do {
      const entrada = await pergunta(`Nota ${i} (0 a 10): `);
      valor = parseFloat(entrada.replace(',', '.'));
      if (isNaN(valor) || valor < 0 || valor > 10) {
        console.log('Nota inválida! Digite, o valor da nota, entre 0 e 10.');
        valor = null;
      }
    } while (valor === null);

    notas.push(valor);
  }

  // Calcula média
  const soma = notas.reduce((acumulador, elemento) => acumulador + elemento, 0);
  const media = soma / notas.length;

  // Mostra resultados
  console.log(`\nNotas digitadas: ${notas.join(', ')}`);
  console.log(`Média: ${media.toFixed(2).replace('.', ',')}`);
  console.log(media >= 7 ? 'Aprovado!' : 'Reprovado!');

  rl.close();
})();



