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
