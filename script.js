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

// Homepage carousel: images are defined in index.html; captions are listed here
// in the same order as the .carousel-slide elements.
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const caption = document.querySelector(".carousel-caption");
const prevButton = document.querySelector(".carousel-arrow.prev");
const nextButton = document.querySelector(".carousel-arrow.next");

const captions = [
  "Mosquito Inspired Superhydrophobic Nanostructures",
  "Antireflective Leafhopper Brochosome Particles",
  "3D-Printed Synthetic Brochosomes",
  "Springtail, a Water-Repellent Soil Insect",
  "Springtail Skin Nanostructures",
  "Cicada Wing Inspired Superhydrophobic Nanostructures"
];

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

prevButton.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
  });
});

/*
Image carousel auto-advance every 10 seconds.
Uncomment this block if the homepage images should rotate automatically.
setInterval(() => {
  showSlide(currentSlide + 1);
}, 10000);
*/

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
