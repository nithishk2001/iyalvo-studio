const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = data.get("name").trim();
  const business = data.get("business").trim() || "Not provided";
  const service = data.get("service");
  const message = data.get("message").trim() || "I'd like to discuss my website project.";

  const whatsappMessage = [
    "Hi IYALVO Studio, I'd like to enquire about a project.",
    "",
    `Name: ${name}`,
    `Business: ${business}`,
    `Service: ${service}`,
    `Project details: ${message}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/919487983518?text=${encodeURIComponent(whatsappMessage)}`;
  document.getElementById("form-status").textContent = "Opening WhatsApp with your enquiry. Please press Send there to submit it.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
