// script.js - shared interactivity for all pages
 
// 1. Auto-update footer year
document.getElementById("year").textContent = new Date().getFullYear();
 
// 2. Responsive hamburger menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}
// 3. Hero CTA button scrolls to the features section (index.html only)
const ctaBtn = document.getElementById("ctaBtn");
if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    document.getElementById("features").scrollIntoView({ behavior: "smooth" });
  });
}
 
// 4. Contact form validation (contact.html only)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const status = document.getElementById("formStatus");
 
    if (name.length < 2) {
      status.style.color = "crimson";
      status.textContent = "Please enter a valid name.";
      return;
    }
    if (!email.includes("@")) {
      status.style.color = "crimson";
      status.textContent = "Please enter a valid email address.";
      return;
    }
    status.style.color = "green";
    status.textContent = "Thank you! Your message has been sent successfully.";
    contactForm.reset();
});
}
