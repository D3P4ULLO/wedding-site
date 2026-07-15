document.addEventListener("DOMContentLoaded", () => {
  // Menu Mobile
  const navToggle = document.querySelector("#navToggle");
  const navLinks = document.querySelector("#navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // Countdown
  const eventDate = new Date("2027-09-07T15:00:00");
  const countdownEl = document.getElementById("countdown");

  if (countdownEl) {
    const timer = setInterval(updateCountdown, 1000);
    updateCountdown();

    function updateCountdown() {
      const now = new Date();
      const diff = eventDate - now;
      if (diff <= 0) {
        countdownEl.textContent = "Chegou o dia de dizer sim ao nosso amor!";
        clearInterval(timer);
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);
      const pad = (n) => String(n).padStart(2, "0");
      countdownEl.textContent = `${days} dias ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
    }
  }

  //Carrossel História
  (function () {
    const track = document.querySelector(".carousel-track");
    const indicatorsContainer = document.getElementById("storyIndicators");
    if (!track || !indicatorsContainer) return;

    const items = Array.from(track.children);
    let idx = 0;

    items.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.className = "indicator" + (i === 0 ? " active" : "");
      btn.dataset.index = i;
      btn.setAttribute("aria-label", `Foto ${i + 1}`);
      btn.addEventListener("click", () => {
        idx = i;
        show(idx);
      });
      indicatorsContainer.appendChild(btn);
    });

    const indicators = indicatorsContainer.querySelectorAll(".indicator");

    function show(i) {
      track.style.transform = `translateX(-${i * 100}%)`;
      indicators.forEach((ind, j) => {
        ind.classList.toggle("active", j === i);
      });
    }

    setInterval(() => {
      idx = (idx + 1) % items.length;
      show(idx);
    }, 5000);
  })();

  // formulario RSVP
  (function () {
    const form = document.getElementById("rsvpForm");
    if (!form) return;

    const nome = document.getElementById("nome");
    const telefone = document.getElementById("telefone");

    //  Mascara telefone
    if (telefone) {
      telefone.addEventListener("input", (e) => {
        let v = e.target.value.replace(/\D/g, "");
        if (v.length > 11) v = v.slice(0, 11);
        if (v.length > 6) {
          v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
        } else if (v.length > 2) {
          v = v.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
        } else if (v.length > 0) {
          v = v.replace(/^(\d{0,2})/, "($1");
        }
        e.target.value = v;
      });
    }

    function showAlert(message, type) {
      const alertEl = document.createElement("div");
      alertEl.innerHTML = `
 <div class="alert alert-${type} alert-dismissible fade show" role="alert"
             style="position:fixed; top:20px; left:50%; transform:translateX(-50%); z-index:9999; min-width:300px;">
          ${message}
          <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
      document.body.appendChild(alertEl);
      setTimeout(() => alertEl.remove(), 3000);
    }

    function clearErrors() {
      form.querySelectorAll(".input-error").forEach((el) => {
        el.classList.remove("input-error");
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();

      let hasError = false;
      if (nome.value.trim() === "") {
        nome.classList.add("input-error");
        hasError = true;
      }
      if (telefone.value.trim() === "") {
        telefone.classList.add("input-error");
        hasError = true;
      }
      if (hasError) {
        showAlert("Por favor, preencha todos os campos", "danger");
        return;
      }

      const submitBtn = form.querySelector(".btn.primary");
      const originalText = submitBtn.textContent;

      // Estado: Enviado
      submitBtn.classList.add("is-loading");
      submitBtn.innerHTML = '<span class="btn-spinner"></span>Enviando...';

      const whatsappNumber = "5511999999999";
      let msg = `Confirmação de presença:%0A`;
      msg += `Nome: ${nome.value}%0A`;
      msg += `Telefone: ${telefone.value}%0A`;

      setTimeout(() => {
        window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, "_blank");

        // Estado: Sucesso
        submitBtn.classList.remove("is-loading");
        submitBtn.classList.add("is-success");
        submitBtn.innerHTML = "✓ Presença Confirmada!";

        form.reset();
        clearErrors();

        // Volta ao normal
        setTimeout(() => {
          submitBtn.classList.remove("is-success");
          submitBtn.textContent = originalText;
        }, 3000);
      }, 800);
    });
  })();

  // Carrossel Presentes
  (function () {
    const track = document.querySelector(".carousel-slids");
    const paginationContainer = document.getElementById("giftsPagination");
    if (!track || !paginationContainer) return;

    const items = Array.from(track.children);
    const totalItems = items.length;
    let idx = 0;

    function getVisibleCount() {
      const width = window.innerWidth;
      if (width <= 480) return 1;
      if (width <= 768) return 2;
      if (width <= 1024) return 3;
      return 4;
    }

    function getTotalPages() {
      const visible = getVisibleCount();
      return Math.max(1, totalItems - visible + 1);
    }

    function renderDots() {
      const totalPages = getTotalPages();
      paginationContainer.innerHTML = "";
      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement("button");
        dot.className = "gifts-dot" + (i === idx ? " active" : "");
        dot.setAttribute("aria-label", `Pagina ${i + 1}`);
        dot.addEventListener("click", () => {
          idx = i;
          show(idx);
        });
        paginationContainer.appendChild(dot);
      }
    }

    function updateDots() {
      const dots = paginationContainer.querySelectorAll(".gifts-dot");
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === idx);
      });
    }

    function show(i) {
      const visible = getVisibleCount();
      track.style.transform = `translateX(-${i * (100 / visible)}%)`;
      updateDots();
    }

    document.getElementById("nextGifts").addEventListener("click", () => {
      const totalPages = getTotalPages();
      idx = (idx + 1) % getTotalPages();
      show(idx);
    });

    document.getElementById("prevGifts").addEventListener("click", () => {
      const totalPages = getTotalPages();
      idx = (idx - 1 + totalPages) % totalPages;
      show(idx);
    });

    renderDots();

    window.addEventListener("resize", () => {
      idx = 0;
      renderDots();
      show(0);
    });
  })();

  // Envio de MSG
  (function () {
    if (typeof emailjs === "undefined") return;
    emailjs.init("FeqhZz1p5dSwrXfka");

    const form = document.getElementById("messageFor");
    if (!form) return;

    const nome = document.getElementById("msgNome");
    const mensagem = document.getElementById("mensagem");
    const statusMsg = document.getElementById("msgStatus");

    function showAlert(type, message, timeout = 4000) {
      if (!statusMsg) return;
      statusMsg.innerHTML = `
      <div class="alert alert-${type} alert-dismissible fade show" role="alert">
          ${message}
       <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>`;

      setTimeout(() => {
        const alert = statusMsg.querySelector(".alert");
        if (alert) {
          alert.classList.add("show");
          setTimeout(() => alert.remove(), 150);
        }
      }, timeout);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (nome.value.trim() === "" || mensagem.value.trim() === "") {
        showAlert("warning", "Por favor, preencha todos os campos.");
        return;
      }

      const submitBtn = form.querySelector(".btn.primary");
      const originalText = submitBtn.textContent;

      // Estado: Enviado
      submitBtn.classList.add("is-loading");
      submitBtn.innerHTML = '<span class="btn-spinner"></span>Enviando...';

      const params = {
        msgNome: nome.value,
        mensagem: mensagem.value,
      };

      emailjs
        .send("service_xwavdni", "template_cu9t9ua", params)
        .then(() => {
          // Sucesso
          submitBtn.classList.remove("is-loading");
          submitBtn.classList.add("is-success");
          submitBtn.innerHTML = "✓ Mensagem Enviada!";
          form.reset();

          setTimeout(() => {
            submitBtn.classList.remove("is-success");
            submitBtn.textContent = originalText;
          }, 3000);
        })
        .catch((err) => {
          // Erro
          console.error(err);
          submitBtn.classList.remove("is-loading");
          submitBtn.innerHTML = originalText;
          showAlert(
            "danger",
            "Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.",
          );
        });
    });
  })();

  // Pix Modais
  (function () {
    const openButtons = document.querySelectorAll(".open-modal");
    const closeButtons = document.querySelectorAll(".close-modal");

    openButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.modal);
        if (modal) modal.setAttribute("aria-hidden", false);
      });
    });

    closeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.closest(".modal").setAttribute("aria-hidden", true);
      });
    });

    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.setAttribute("aria-hidden", true);
      });
    });
  })();

  // Animção de Scroll
  (function () {
    const revealElements = document.querySelectorAll(".reveal");
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    revealElements.forEach((el) => observer.observe(el));
  })();
});
