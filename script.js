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

// Mobile: hide the fixed header while scrolling down, show it again on scroll up.
// Desktop keeps the header visible. The header never hides while the menu is open.
const siteHeader = document.querySelector(".site-header");
const mobileQuery = window.matchMedia("(max-width: 850px)");
let lastScrollY = Math.max(window.scrollY, 0);
let scrollTicking = false;

function updateHeaderOnScroll() {
  const y = Math.max(window.scrollY, 0);
  const delta = y - lastScrollY;
  if (!mobileQuery.matches || navLinks.classList.contains("active") || y < 80) {
    siteHeader.classList.remove("nav-hidden");
  } else if (delta > 6) {
    siteHeader.classList.add("nav-hidden");
  } else if (delta < -6) {
    siteHeader.classList.remove("nav-hidden");
  }
  if (Math.abs(delta) > 6 || y < 80) lastScrollY = y;
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateHeaderOnScroll);
    scrollTicking = true;
  }
}, { passive: true });

mobileQuery.addEventListener("change", () => siteHeader.classList.remove("nav-hidden"));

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
// Default motion is a cross-fade (auto-advance, arrows, dots). When the change
// comes from a swipe, pass slide = true and a direction (1 = next, -1 = previous):
// the new image then slides in from that side and the old one slides out.
const SLIDE_MS = 450;
const swipeBox = document.querySelector(".hero-carousel");
let slideCleanup = null;

function clearInline(slide) {
  slide.style.transition = "";
  slide.style.transform = "";
  slide.style.opacity = "";
}

function showSlide(index, slide = false, dir = 1) {
  const next = (index + slides.length) % slides.length;
  if (next === currentSlide) return;

  const outgoing = slides[currentSlide];
  const incoming = slides[next];

  // Finish any swipe still in progress before starting the next change.
  if (slideCleanup) {
    clearTimeout(slideCleanup);
    slideCleanup = null;
    slides.forEach(clearInline);
  }

  if (slide && !reduceMotion) {
    const motion = `transform ${SLIDE_MS}ms ease`;
    // Move by the full box width (images can be narrower than the box).
    const shift = swipeBox ? swipeBox.clientWidth : incoming.clientWidth;
    // Place the incoming image just off screen on the swipe side, fully visible.
    incoming.style.transition = "none";
    incoming.style.opacity = "1";
    incoming.style.transform = `translateX(${dir * shift}px)`;
    outgoing.style.transition = "none";
    outgoing.style.opacity = "1";
    void incoming.offsetWidth;

    incoming.style.transition = motion;
    outgoing.style.transition = motion;
    incoming.style.transform = "translateX(0)";
    outgoing.style.transform = `translateX(${-dir * shift}px)`;

    // Afterwards hand control back to the normal fade styles.
    slideCleanup = setTimeout(() => {
      outgoing.style.transition = "none";
      clearInline(incoming);
      outgoing.style.opacity = "";
      outgoing.style.transform = "";
      void outgoing.offsetWidth;
      outgoing.style.transition = "";
      slideCleanup = null;
    }, SLIDE_MS + 30);
  }

  outgoing.classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = next;
  incoming.classList.add("active");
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

// Touch: swipe left or right on the image to change slides (phones and tablets).
// Mostly vertical gestures are left alone so the page still scrolls normally.
const swipeArea = document.querySelector(".hero-carousel");
if (swipeArea) {
  let touchStartX = 0;
  let touchStartY = 0;
  let touchActive = false;

  swipeArea.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    touchActive = true;
    stopAuto();
  }, { passive: true });

  swipeArea.addEventListener("touchend", (event) => {
    if (!touchActive) return;
    touchActive = false;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      showSlide(currentSlide + (dx < 0 ? 1 : -1), true, dx < 0 ? 1 : -1);
    }
    startAuto();
  }, { passive: true });

  swipeArea.addEventListener("touchcancel", () => {
    touchActive = false;
    startAuto();
  }, { passive: true });
}

startAuto();

// Publications: show or hide the full publication list below the selected ones.
const fullToggle = document.querySelector(".full-toggle");
const fullList = document.getElementById("full-publication-list");

if (fullToggle && fullList) {
  fullToggle.addEventListener("click", () => {
    const opening = fullList.hidden;
    fullList.hidden = !opening;
    fullToggle.setAttribute("aria-expanded", String(opening));
    fullToggle.textContent = opening ? "Hide full publication list" : "Show all publications";
  });
}
