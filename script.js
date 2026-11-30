document.addEventListener("DOMContentLoaded", () => {
  iniciarAnimacoesScroll();
  iniciarTerminal();
  iniciarFiltros();
  iniciarBotoesCopiar();
  iniciarTilt3D();
  iniciarScrollSpy();
  iniciarScrollSuave();
});

function iniciarAnimacoesScroll() {
  const elementos = document.querySelectorAll(".revelar, .revelar-esquerda, .revelar-direita, .revelar-card");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("ativo");
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  elementos.forEach(el => observer.observe(el));
}

function iniciarTerminal() {
  const texto = "powercfg /list";
  const elementoTexto = document.getElementById("efeito-digitacao");
  const resultado = document.getElementById("resultado-terminal");
  
  if (!elementoTexto || !resultado) return;

  let index = 0;
  
  function digitar() {
    if (index < texto.length) {
      elementoTexto.textContent += texto.charAt(index);
      index++;
      setTimeout(digitar, 80);
    } else {
      setTimeout(() => {
        resultado.classList.add("mostrar");
      }, 500);
    }
  }
  
  setTimeout(digitar, 1200);
}

function iniciarFiltros() {
  const botoes = document.querySelectorAll(".btn-filtro");
  const cards = document.querySelectorAll(".card");

  botoes.forEach(botao => {
    botao.addEventListener("click", () => {
      botoes.forEach(b => b.classList.remove("ativo"));
      botao.classList.add("ativo");

      const filtro = botao.getAttribute("data-target");

      cards.forEach(card => {
        card.classList.remove("mostrar");
        card.classList.add("escondido");

        if (filtro === "todos" || card.classList.contains(filtro)) {
          card.classList.remove("escondido");
          void card.offsetWidth; 
          card.classList.add("mostrar");
        }
      });
    });
  });
}

function iniciarBotoesCopiar() {
  const botoes = document.querySelectorAll(".btn-copiar");

  botoes.forEach(botao => {
    botao.addEventListener("click", async (e) => {
      const rect = botao.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      botao.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);

      const wrapper = botao.parentElement;
      const codigoElement = wrapper.querySelector("code");
      
      if (codigoElement) {
        try {
          await navigator.clipboard.writeText(codigoElement.textContent.trim());
          const textoOriginal = botao.textContent;
          
          botao.textContent = "COPIADO!";
          botao.classList.add("copiado");
          
          setTimeout(() => {
            botao.textContent = textoOriginal;
            botao.classList.remove("copiado");
          }, 2000);
        } catch (err) {
          botao.textContent = "ERRO";
          setTimeout(() => botao.textContent = "COPIAR", 2000);
        }
      }
    });
  });
}

function iniciarTilt3D() {
  const cards = document.querySelectorAll("[data-tilt]");
  
  if (window.matchMedia("(hover: none)").matches) return;

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

function iniciarScrollSpy() {
  const secoes = document.querySelectorAll("section[id]");
  const linksNav = document.querySelectorAll(".link-nav");

  window.addEventListener("scroll", () => {
    let secaoAtual = "";
    const scrollY = window.scrollY;
    const headerHeight = 120;

    secoes.forEach(secao => {
      const topo = secao.offsetTop - headerHeight;
      const altura = secao.offsetHeight;
      
      if (scrollY >= topo && scrollY < topo + altura) {
        secaoAtual = secao.getAttribute("id");
      }
    });

    if (scrollY < 300) secaoAtual = "inicio";

    linksNav.forEach(link => {
      link.classList.remove("ativo");
      if (link.getAttribute("href") === `#${secaoAtual}`) {
        link.classList.add("ativo");
      }
    });
  });
}

function iniciarScrollSuave() {
  const botoesScroll = document.querySelectorAll(".btn-scroll");
  
  botoesScroll.forEach(botao => {
    botao.addEventListener("click", () => {
      const targetId = botao.getAttribute("data-target");
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - 100;
        
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
      }
    });
  });
}