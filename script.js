document.getElementById("year").textContent =
  new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

/* Efek mengetik otomatis */
const typingElement = document.getElementById("typing");

if (typingElement) {
  const words = [
    "Mahasiswa.",
    "Web Designer.",
    "Creative Learner.",
    "Future Developer."
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const word = words[wordIndex];

    typingElement.textContent = word.substring(0, charIndex);

    if (!deleting) {
      charIndex++;
      if (charIndex > word.length) {
        deleting = true;
        setTimeout(typeEffect, 1200);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        charIndex = 0;
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(typeEffect, deleting ? 45 : 100);
  }

  typeEffect();
}

/* Partikel bercahaya di beranda */
const canvas = document.getElementById("particles");
const hero = document.querySelector(".hero");
const ctx = canvas?.getContext("2d");

if (canvas && hero && ctx) {
  let particles = [];
  let width = 0;
  let height = 0;
  let animationFrame;

  function resizeCanvas() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = rect.width;
    height = rect.height;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(
      75,
      Math.max(30, Math.floor(width / 14))
    );

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.5,
      dy: -Math.random() * 0.45 - 0.1,
      alpha: Math.random() * 0.6 + 0.2
    }));
  }

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.dx;
      p.y += p.dy;

      if (p.y < -5) p.y = height + 5;
      if (p.x < -5) p.x = width + 5;
      if (p.x > width + 5) p.x = -5;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(190, 170, 255, ${p.alpha})`;
      ctx.shadowBlur = 12;
      ctx.shadowColor = "#8b5cf6";
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    animationFrame = requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  animateParticles();

  window.addEventListener("resize", resizeCanvas);
}

/* Spotlight interaktif pada area beranda */
const heroArea = document.querySelector(".hero");

if (heroArea) {
  heroArea.addEventListener("pointermove", (event) => {
    const rect = heroArea.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    heroArea.style.setProperty("--mouse-x", `${x}px`);
    heroArea.style.setProperty("--mouse-y", `${y}px`);
  });

  heroArea.addEventListener("pointerleave", () => {
    heroArea.style.setProperty("--mouse-x", "50%");
    heroArea.style.setProperty("--mouse-y", "50%");
  });
}
