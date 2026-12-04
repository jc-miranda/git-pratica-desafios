const valor = document.getElementById('valor');
const mensagem = document.getElementById('mensagem');
const btnMais = document.getElementById('btn-mais');
const btnMenos = document.getElementById('btn-menos');
const btnReset = document.getElementById('btn-reset');

let contador = 0;

function atualizarTela(texto) {
  valor.textContent = contador;
  mensagem.textContent = texto;
}

btnMais.addEventListener('click', function () {
  contador++;
  atualizarTela('Você aumentou a contagem.');
});

btnMenos.addEventListener('click', function () {
  contador--;
  atualizarTela('Você diminuiu a contagem.');
});

btnReset.addEventListener('click', function () {
  contador = 0;
  atualizarTela('Contador resetado.');
});
