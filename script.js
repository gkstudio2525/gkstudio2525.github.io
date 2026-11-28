const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const mainImg = document.getElementById("galleryMainImg");
const captionEl = document.getElementById("galleryCaption");
const thumbs = document.querySelectorAll(".gallery-thumbs .thumb");

thumbs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const src = btn.getAttribute("data-src");
    const caption = btn.getAttribute("data-caption");
    if (mainImg && src) mainImg.src = src;
    if (captionEl && caption) captionEl.textContent = caption;
    thumbs.forEach((t) => t.classList.remove("active"));
    btn.classList.add("active");
  });
});

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}
