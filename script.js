const botoes = document.querySelectorAll(".botao-reacao");

botoes.forEach(function (botao) {
  let curtiu = false;

  botao.addEventListener("click", botaoClicado);

  function botaoClicado() {
    const texto = botao.querySelector("span");

    if (curtiu === false) {
      texto.textContent++;
      curtiu = true;
    } else {
      texto.textContent--;
      curtiu = false;
    }
  }
});
