// Small, accessible interactions for the portfolio.
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
function closeMenu() {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Buka navigasi");
  mobileNav.hidden = true;
}
if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Buka navigasi" : "Tutup navigasi");
    mobileNav.hidden = open;
  });
  mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 767) closeMenu();
  });
}

// Four-panel carousel. Buttons and dots work with mouse, touch, and keyboard.
const track = document.querySelector("#carousel-track");
const slides = [...document.querySelectorAll(".carousel-slide")];
const prevButton = document.querySelector("#carousel-prev");
const nextButton = document.querySelector("#carousel-next");
const currentLabel = document.querySelector("#slide-current");
const dots = [...document.querySelectorAll(".carousel-dot")];
let activeSlide = 0;

function showSlide(index) {
  if (!track || slides.length === 0) return;
  activeSlide = Math.max(0, Math.min(index, slides.length - 1));
  track.style.transform = `translateX(calc(${activeSlide} * -100% - ${activeSlide} * 16px))`;
  if (currentLabel) currentLabel.textContent = String(activeSlide + 1).padStart(2, "0");
  if (prevButton) prevButton.disabled = activeSlide === 0;
  if (nextButton) nextButton.disabled = activeSlide === slides.length - 1;
  dots.forEach((dot, index) => {
    const selected = index === activeSlide;
    dot.classList.toggle("active", selected);
    if (selected) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}
prevButton?.addEventListener("click", () => showSlide(activeSlide - 1));
nextButton?.addEventListener("click", () => showSlide(activeSlide + 1));
dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));
document.addEventListener("keydown", event => {
  const carousel = document.querySelector(".carousel-section");
  if (!carousel || !carousel.contains(document.activeElement)) return;
  if (event.key === "ArrowLeft") showSlide(activeSlide - 1);
  if (event.key === "ArrowRight") showSlide(activeSlide + 1);
});
showSlide(0);