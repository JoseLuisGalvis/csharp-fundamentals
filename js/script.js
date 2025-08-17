// Dark Mode Toggle
const toggle = document.getElementById("darkModeToggle");
const icon = document.getElementById("darkIcon");

// Ver preferencia guardada o la del sistema
const preferred = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

if (preferred === "dark" || (!preferred && systemPrefersDark)) {
  document.body.classList.add("dark");
  icon.classList.remove("bi-moon-fill");
  icon.classList.add("bi-sun-fill");
  icon.style.color = "yellow";
}

// Toggle manual
toggle.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    icon.classList.remove("bi-moon-fill");
    icon.classList.add("bi-sun-fill");
    icon.style.color = "yellow";
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.remove("bi-sun-fill");
    icon.classList.add("bi-moon-fill");
    icon.style.color = "#0d6efd";
    localStorage.setItem("theme", "light");
  }
});

// AOS Animations
AOS.init({
  once: true,
  duration: 700,
  offset: 60,
  easing: "ease-out-cubic",
});

// Smooth scrolling para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Cerrar el menú al hacer clic en un enlace (móvil)
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbar = document.querySelector(".navbar-collapse");
    if (navbar.classList.contains("show")) {
      new bootstrap.Collapse(navbar).toggle();
    }
  });
});

// Efecto de parallax suave en el hero
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");
  const rate = scrolled * -0.5;

  if (hero) {
    hero.style.transform = `translate3d(0, ${rate}px, 0)`;
  }
});

// Resaltar enlace activo en navbar según scroll
window.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll(".section, #hero");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Animación de conteo para números
function animateNumbers() {
  const numbers = document.querySelectorAll(".animate-number");
  numbers.forEach((num) => {
    const target = parseInt(num.getAttribute("data-target"));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      num.textContent = Math.floor(current);
    }, 16);
  });
}

// Ejecutar animación cuando sea visible
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateNumbers();
      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".animate-number").forEach((num) => {
  observer.observe(num);
});

// Bloquear clic derecho (opcional)
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
  // Comentado para permitir inspeccionar durante desarrollo
  // alert("⚠️ Acción deshabilitada en esta página.");
});

// Easter egg: Konami Code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener("keydown", (e) => {
  konamiCode.push(e.keyCode);
  if (konamiCode.length > konamiSequence.length) {
    konamiCode.shift();
  }

  if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
    document.body.style.transform = "rotate(360deg)";
    document.body.style.transition = "transform 2s ease-in-out";
    setTimeout(() => {
      document.body.style.transform = "rotate(0deg)";
    }, 2000);
    konamiCode = [];
  }
});
