(function () {
  const botao = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".header nav");
  if (!botao || !nav) return;

  function fecharMenu() {
    nav.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir menu");
  }

  botao.addEventListener("click", function () {
    const aberto = nav.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  nav.addEventListener("click", function (evento) {
    if (evento.target.closest("a")) fecharMenu();
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && nav.classList.contains("aberto")) {
      fecharMenu();
      botao.focus();
    }
  });
})();

(function () {
  const lista = document.getElementById("lista-projetos");
  const botoes = document.querySelectorAll(".carrossel-btn");
  if (!lista || !botoes.length) return;

  function passo() {
    const card = lista.querySelector(".projeto-card");
    const gap = parseFloat(getComputedStyle(lista).columnGap) || 0;
    return card ? card.getBoundingClientRect().width + gap : lista.clientWidth;
  }

  function atualizarBotoes() {
    const max = lista.scrollWidth - lista.clientWidth - 2;
    botoes.forEach(function (botao) {
      const direcao = Number(botao.dataset.direcao);
      botao.disabled = direcao < 0 ? lista.scrollLeft <= 2 : lista.scrollLeft >= max;
    });
  }

  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      lista.scrollBy({ left: Number(botao.dataset.direcao) * passo() });
    });
  });

  lista.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowRight") lista.scrollBy({ left: passo() });
    if (evento.key === "ArrowLeft") lista.scrollBy({ left: -passo() });
  });

  lista.addEventListener("scroll", atualizarBotoes, { passive: true });
  window.addEventListener("resize", atualizarBotoes);
  atualizarBotoes();
})();
