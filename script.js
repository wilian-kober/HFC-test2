
const WHATSAPP_NUMBER = "5551998613748";

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const contactForm = document.querySelector("[data-contact-form]");
const whatsappLinks = document.querySelectorAll("[data-whatsapp-link]");

function updateWhatsAppLinks() {
  whatsappLinks.forEach((link) => {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  });
}

function closeMenu() {
  nav?.classList.remove("open");
  menuButton?.classList.remove("active");
  menuButton?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function toggleMenu() {
  const isOpen = nav?.classList.toggle("open");
  menuButton?.classList.toggle("active", isOpen);
  menuButton?.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
}

function handleHeaderShadow() {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 10);
}

function setupRevealAnimation() {
  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a[href^='#']");

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupContactForm() {
  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();

    const whatsappMessage = [
      "Olá, HFC! Quero conversar sobre um projeto.",
      "",
      `Nome: ${name}`,
      `E-mail: ${email}`,
      phone ? `WhatsApp: ${phone}` : "",
      "",
      `Ideia do projeto: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function setupNavigation() {
  menuButton?.addEventListener("click", toggleMenu);

  document.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

updateWhatsAppLinks();
setupNavigation();
setupRevealAnimation();
setupActiveNav();
setupContactForm();
handleHeaderShadow();
window.addEventListener("scroll", handleHeaderShadow, { passive: true });
