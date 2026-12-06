"use strict";

// Preencha com seus dados reais para habilitar os botões de envio.
const contact = {
  email: "",
  whatsapp: "5591980849759", // Formato internacional com DDI e DDD, apenas números.
};

const iconPaths = {
  "arrow-up": '<path d="M6 18 18 6M8 6h10v10"/>',
  "arrow-right": '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  "arrow-down": '<path d="M12 5v14m-6-6 6 6 6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  "chevron-right": '<path d="m9 6 6 6-6 6"/>',
  moon: '<path d="M20.7 15.1A8.6 8.6 0 0 1 8.9 3.3 9 9 0 1 0 20.7 15.1Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  spark: '<path d="M12 2.5 14.2 9.8 21.5 12l-7.3 2.2-2.2 7.3-2.2-7.3L2.5 12l7.3-2.2L12 2.5Z"/>',
  pen: '<path d="m14 5 5 5M4 20l4.8-1.1L20 7.7a2 2 0 0 0 0-2.8l-.9-.9a2 2 0 0 0-2.8 0L5.1 15.2 4 20Z"/>',
  devices: '<rect x="3" y="4" width="14" height="12" rx="2"/><rect x="15" y="9" width="6" height="11" rx="1"/><path d="M7 20h4m-2-4v4"/>',
  bolt: '<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
  people: '<circle cx="12" cy="7" r="3"/><path d="M6 20v-2a6 6 0 0 1 12 0v2M6 8a2.5 2.5 0 0 0 0 5m12-5a2.5 2.5 0 0 1 0 5M2 19v-1a4 4 0 0 1 3-4m17 5v-1a4 4 0 0 0-3-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4m0 3h.01"/>',
  chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L4 20l.9-4.1a8.5 8.5 0 1 1 15.6-4.4ZM8.5 11.5h7"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
};

document.querySelectorAll("[data-icon]").forEach((placeholder) => {
  const paths = iconPaths[placeholder.dataset.icon];
  if (!paths) return;
  placeholder.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
});

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");


function applyTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Ativar tema claro" : "Ativar tema escuro");

}

applyTheme(root.dataset.theme === "dark");
themeToggle.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  applyTheme(dark);
  try {
    localStorage.setItem("forma-theme", root.dataset.theme);
  } catch {
    // O tema continua disponível quando o navegador restringe o armazenamento local.
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function setMenu(open) {
  navigation.toggleAttribute("data-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuToggle.addEventListener("click", () => setMenu(!navigation.hasAttribute("data-open")));
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("pointerdown", (event) => {
  if (navigation.hasAttribute("data-open") && !navigation.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.hasAttribute("data-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
window.matchMedia("(max-width: 720px)").addEventListener("change", () => setMenu(false));

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.06 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  root.classList.add("motion-ready");
}

const form = document.querySelector("#contact-form");
if (form) {
  const projectField = form.elements.namedItem("project");
  const formStatus = document.querySelector("#form-status");
  const whatsappUrl = "https://wa.me/" + contact.whatsapp;
  document.querySelector("#footer-whatsapp").href = whatsappUrl;
  document.querySelector("#footer-whatsapp-item").hidden = false;
  if (contact.email) {
    document.querySelector("#footer-email").href = "mailto:" + contact.email;
    document.querySelector("#footer-email-item").hidden = false;
  }

  function selectPlan(plan) {
    if (projectField.value === plan || !Array.from(projectField.options).some((option) => option.value === plan)) return;
    projectField.value = plan;
    projectField.dispatchEvent(new Event("change", { bubbles: true }));
  }

  selectPlan(new URLSearchParams(location.search).get("projeto"));

  document.querySelector("#dialog-cta").addEventListener("click", (event) => selectPlan(event.currentTarget.dataset.plan));
  document.querySelectorAll("[data-plan]").forEach((link) => {
    link.addEventListener("click", () => selectPlan(link.dataset.plan));
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name").trim();
    const message = data.get("message").trim();

    if (!name || !message) {
      formStatus.textContent = "Informe seu nome e descreva seu projeto.";
      form.elements.namedItem(name ? "message" : "name").focus();
      return;
    }

    const summary = [
      "Olá, Stardust Studio! Quero um orçamento para o meu site.",
      "",
      "Nome: " + name,
      "E-mail: " + data.get("email"),
      "Tipo de projeto: " + data.get("project"),
      "",
      "Sobre o projeto",
      message,
    ].join("\n");

    location.assign(whatsappUrl + "?text=" + encodeURIComponent(summary));
  });

  form.addEventListener("input", () => {
    formStatus.textContent = "";
  });
}
