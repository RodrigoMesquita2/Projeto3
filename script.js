/* =====================================================================
   Projeto 3 - "Eu ensino JavaScript"
   Tema 14: Interação com HTML - DOM e Eventos Básicos

   O DOM (Document Object Model) é a "árvore" de elementos que o
   navegador cria a partir do HTML. O JavaScript lê e altera essa árvore.
   ===================================================================== */

// Esta função é chamada pelo onclick do primeiro botão (ver index.html)
function mudarCorETitulo() {
  // 1) SELECIONAR os elementos pelo seu id
  const pagina = document.getElementById("pagina");
  const titulo = document.getElementById("titulo");

  // 2) ALTERAR o estilo CSS do fundo com .style
  pagina.style.backgroundColor = "lightblue";

  // 3) ALTERAR o texto do título com .textContent
  titulo.textContent = "Mudaste a cor e o título!";
}

// Esta função é chamada pelo onclick do botão "Repor"
function repor() {
  document.getElementById("pagina").style.backgroundColor = "#f4f6fb";
  document.getElementById("titulo").textContent =
    "Eu ensino JavaScript: DOM e Eventos";
}
