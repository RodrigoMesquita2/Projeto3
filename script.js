/* =====================================================================
   Projeto 3 - "Eu ensino JavaScript"
   Tema 14: Interação com HTML - DOM e Eventos Básicos

   O que é o DOM?
   O DOM (Document Object Model) é a "árvore" de elementos que o
   navegador cria a partir do HTML. O JavaScript pode ler e alterar
   essa árvore, e é assim que uma página fica interativa.
   ===================================================================== */


/* ---------------------------------------------------------------------
   DEMO 1: mini-desafio (mudar cor de fundo e título)
   Ideias: getElementById, .textContent, .style e o evento onclick
   --------------------------------------------------------------------- */

// Lista de cores para o fundo da página (um array simples)
const cores = ["#ffd6d6", "#d6f5d6", "#d6e4ff", "#fff3c4", "#ead6ff"];

// Variável que guarda qual a cor atual (começa na posição 0)
let posicaoCor = 0;

// Esta função é chamada pelo onclick do botão no HTML
function mudarCorETitulo() {
  // 1) SELECIONAR os elementos pelo seu id
  const pagina = document.getElementById("pagina");
  const titulo = document.getElementById("titulo");

  // 2) ALTERAR o estilo CSS do fundo com .style
  pagina.style.backgroundColor = cores[posicaoCor];

  // 3) ALTERAR o texto do título com .textContent
  titulo.textContent = "Mudaste a cor " + (posicaoCor + 1) + " vez(es)!";

  // 4) Avançar para a próxima cor; o "%" volta ao início no fim da lista
  posicaoCor = (posicaoCor + 1) % cores.length;
}

// Volta a página ao estado inicial
function repor() {
  document.getElementById("pagina").style.backgroundColor = "#f4f6fb";
  document.getElementById("titulo").textContent =
    "Eu ensino JavaScript: DOM e Eventos";
  posicaoCor = 0;
}


/* ---------------------------------------------------------------------
   DEMO 2: ler um valor escrito pelo utilizador e mostrá-lo no ecrã
   --------------------------------------------------------------------- */
function cumprimentar() {
  // .value dá-nos o texto que está dentro do <input>
  const nome = document.getElementById("campoNome").value;

  // Se o campo estiver vazio, avisamos o utilizador
  if (nome === "") {
    document.getElementById("mensagem").textContent =
      "Escreve primeiro o teu nome!";
  } else {
    // Template literal (crase + ${...}) para juntar texto e variáveis
    document.getElementById("mensagem").textContent = `Olá, ${nome}! 👋`;
  }
}


/* ---------------------------------------------------------------------
   DEMO 3: alterar vários estilos com .style
   --------------------------------------------------------------------- */
let tamanhoLetra = 16;   // tamanho em píxeis

function aumentarLetra() {
  tamanhoLetra = tamanhoLetra + 4;
  // No JavaScript as propriedades CSS escrevem-se em camelCase:
  // font-size  ->  fontSize
  document.getElementById("frase").style.fontSize = tamanhoLetra + "px";

  // Para não crescer sem fim, voltamos ao tamanho inicial
  if (tamanhoLetra >= 40) {
    tamanhoLetra = 12;
  }
}

function mudarCorTexto() {
  // Math.random() dá um número entre 0 e 1; multiplicamos para escolher
  // um valor de 0 a 255 para cada canal de cor (vermelho, verde, azul)
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  document.getElementById("frase").style.color = `rgb(${r}, ${g}, ${b})`;
}


/* ---------------------------------------------------------------------
   DEMO 4: contador, usando addEventListener
   Alternativa ao onclick="" no HTML: ligamos o evento diretamente
   no JavaScript, o que mantém o HTML mais limpo.
   --------------------------------------------------------------------- */
let cliques = 0;

const botaoContador = document.getElementById("botaoContador");

// "click" é o nome do evento; a função é executada em cada clique
botaoContador.addEventListener("click", function () {
  cliques++;   // o mesmo que cliques = cliques + 1
  document.getElementById("contador").textContent = cliques;
});
