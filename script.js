// Mobile navigation: opens/closes the menu on small screens.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Homepage carousel: images and their captions are both defined in index.html.
// Each .carousel-slide carries its caption in a data-caption attribute.
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const caption = document.querySelector(".carousel-caption");
const prevButton = document.querySelector(".carousel-arrow.prev");
const nextButton = document.querySelector(".carousel-arrow.next");

const captions = Array.from(slides, (slide) => slide.dataset.caption || slide.alt || "");

let currentSlide = 0;

// Shows one slide, updates the active dot, and replaces the caption text.
function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
  caption.textContent = captions[currentSlide];
}

// Auto-advance every 6 seconds. Manual navigation restarts the timer, and the
// carousel pauses while the pointer is over it. Users who prefer reduced motion
// get no auto-advance.
const AUTO_ADVANCE_MS = 6000;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let autoTimer = null;

function startAuto() {
  if (reduceMotion) return;
  stopAuto();
  autoTimer = setInterval(() => showSlide(currentSlide + 1), AUTO_ADVANCE_MS);
}

function stopAuto() {
  if (autoTimer) clearInterval(autoTimer);
  autoTimer = null;
}

prevButton.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  startAuto();
});

nextButton.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  startAuto();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    startAuto();
  });
});

const carousel = document.querySelector(".hero-image");
if (carousel) {
  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);
}

startAuto();

// Publications: show or hide the earlier (2012–2014) papers.
const earlierToggle = document.querySelector(".earlier-toggle");
const publicationList = document.querySelector(".publication-list");

if (earlierToggle && publicationList) {
  earlierToggle.addEventListener("click", () => {
    const expanded = publicationList.classList.toggle("show-earlier");
    earlierToggle.setAttribute("aria-expanded", String(expanded));
    earlierToggle.textContent = expanded
      ? "Hide earlier publications"
      : "Show earlier publications (2012–2014)";
  });
}
