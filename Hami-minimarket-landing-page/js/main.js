// js/main.js
import { getItemCount } from "./cart.js";

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const topBtn = document.getElementById("topBtn");
  const yearSpan = document.getElementById("year");
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");
  const navCartCount = document.getElementById("navCartCount");

  // Set current year in footer
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("showMenu");
    });
  }

  // Back to top button show/hide
  if (topBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        topBtn.style.display = "block";
      } else {
        topBtn.style.display = "none";
      }
    });

    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Simple contact form handler
  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactStatus.textContent = "Thank you! We received your message.";
      contactStatus.style.color = "#FFC107";

      // clear fields
      contactForm.reset();
    });
  }

  // Nav cart counter (shared across all pages)
  if (navCartCount) {
    navCartCount.textContent = getItemCount();
  }
});
