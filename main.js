
// ===== main.js =====
document.addEventListener("DOMContentLoaded", function () {
  console.log("Site Minha História Escolar carregado ✅");

  // Efeito suave ao aparecer as seções (fade-in ao rolar)
  const elementos = document.querySelectorAll("section, article, .card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elementos.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
  }

  // Destaque ao clicar nas notas das redações
  document.querySelectorAll(".nota, .score").forEach((nota) => {
    nota.style.cursor = "pointer";
    nota.addEventListener("click", function () {
      this.style.background = "#7FC8F8";
      this.style.color = "#fff";
      setTimeout(() => {
        this.style.background = "";
        this.style.color = "";
      }, 600);
    });
  });
});
