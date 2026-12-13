/* =====================================================================
   Projeto 3 - "Eu ensino JavaScript"
   Tema 14: Interação com HTML - DOM e Eventos Básicos

   O DOM (Document Object Model) é a "árvore" de elementos que o
   navegador cria a partir do HTML. O JavaScript lê e altera essa árvore.
   ===================================================================== */

// Esta função é chamada pelo onclick de cada botão de cor (ver index.html).
// Recebe a cor (para o fundo) e o nome da cor (para escrever no título).
function mudarCor(cor, nome) {
  // 1) SELECIONAR os elementos pelo seu id
  const pagina = document.getElementById("pagina");
  const titulo = document.getElementById("titulo");

  // 2) ALTERAR o estilo CSS do fundo com .style
  pagina.style.backgroundColor = cor;

  // 3) ALTERAR o texto do título com .textContent
  titulo.textContent = "Mudaste a cor para " + nome + "!";
}

// Esta função é chamada pelo onclick do botão "Repor" e volta ao início.
function repor() {
  document.getElementById("pagina").style.backgroundColor = "#f4f6fb";
  document.getElementById("titulo").textContent =
    "Eu ensino JavaScript: DOM e Eventos";
}
