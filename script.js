// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll progress line + subtle portrait parallax
const line = document.getElementById("progress-line");
const portraitImg = document.getElementById("portrait-img");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  line.style.width = `${h > 0 ? (y / h) * 100 : 0}%`;

  if (portraitImg && y < 700) {
    portraitImg.style.transform = `translateY(${y * 0.05}px) scale(1.03)`;
  }
}, { passive: true });

// Smooth editorial scroll reveal + hairline draw-in
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Smooth cursor-moving ring + ambient glow + subtle portrait shift
const ring = document.getElementById("cursor-ring");
const glow = document.getElementById("cursor-glow");
const portraitCard = document.getElementById("portrait-card");

if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    ring.classList.add("active");
    glow.classList.add("active");
    glow.style.left = `${mx}px`;
    glow.style.top = `${my}px`;

    // Gentle magnetic shift on portrait when moving cursor
    if (portraitCard) {
      const dx = (mx / window.innerWidth - 0.5) * 10;
      const dy = (my / window.innerHeight - 0.5) * 10;
      portraitCard.style.transform = `translate(${dx}px, ${dy}px)`;
    }
  });

  document.addEventListener("mouseleave", () => {
    ring.classList.remove("active");
    glow.classList.remove("active");
  });

  function follow() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(follow);
  }
  follow();

  // Expand ring on interactive elements
  document.querySelectorAll("a, .hl, .proj-media, .portrait, .explore-item").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("hovering"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hovering"));
  });
}