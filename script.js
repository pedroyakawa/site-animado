document.addEventListener("DOMContentLoaded", () => {
    // Faz os elementos entrarem devagar
    gsap.to("form input, #entrar", {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
    });
  
    const button = document.querySelector("#entrar");
  
    // Quando clica no botão
    button.onclick = function (event) {
      event.preventDefault(); // Não envia o formulário
      button.textContent = "Carregando...";
      button.classList.add("loading");
  
      // Depois de 3 segundos volta ao normal
      setTimeout(() => {
        button.textContent = "Entrar";
        button.classList.remove("loading");
      }, 3000);
    };
  
    // Animação de pulsação no hover
    button.onmouseover = () => {
      gsap.to(button, { scale: 1.1, duration: 0.2, ease: "power1.inOut", repeat: -1, yoyo: true });
    };
  
    button.onmouseout = () => {
      gsap.to(button, { scale: 1, duration: 0.2 });
    };
  });