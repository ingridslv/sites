"use strict";

(() => {
  const projects = [
    {
      id: "sanare", title: "Sanare Mulher", label: "Ver apresentação da Sanare Mulher",
      type: "Landing page", category: "Clínica",
      description: "Landing page para uma clínica de saúde da mulher, com apresentação da equipe, serviços e chamadas para agendamento.",
      image: "assets/sanare-mulher.webp", width: 1280, height: 5576,
      scrollPreview: true, plan: "Landing page",
    },
    {
      id: "marcelo", title: "Marcelo Silva Security", label: "Ver apresentação da Marcelo Silva Security",
      type: "Site institucional", category: "Informática",
      description: "Site institucional de informática e segurança, com catálogo de serviços, apresentação da equipe e formulário de orçamento.",
      image: "assets/marcelo-silva-security.webp", width: 1280, height: 4149,
      scrollPreview: true, plan: "Site institucional",
    },
    {
      id: "camila", title: "Camila Sousa Advocacia", label: "Ver apresentação de Camila Sousa Advocacia",
      type: "Landing page", category: "Advocacia",
      description: "Landing page de advocacia com apresentação do escritório, áreas de atuação, perguntas frequentes e chamadas para agendamento.",
      image: "assets/camila-sousa-advocacia.webp", width: 1280, height: 3954,
      scrollPreview: true, plan: "Landing page",
    },
    {
      id: "ebook", title: "Camila Sousa MEI", label: "Ver apresentação de Camila Sousa MEI",
      type: "Landing page para e-book", category: "Advocacia",
      description: "Landing page para o e-book de Camila Sousa Advocacia sobre planejamento previdenciário para MEI, com apresentação do conteúdo e chamadas para adquirir o guia.",
      image: "assets/ebook-advocacia.webp", width: 1280, height: 3446,
      scrollPreview: true, plan: "Landing page",
    },
    {
      id: "ship-supply", title: "Logistic Supply", label: "Ver apresentação de Logistic Supply",
      type: "Site institucional internacional", category: "Logística marítima",
      note: "Nome fictício para o portfólio.",
      description: "Site institucional em inglês para uma empresa de logística marítima, com apresentação de produtos, serviços, clientes e canais de contato.",
      image: "assets/ship-supply-brazil.webp", width: 1280, height: 5303,
      scrollPreview: true, plan: "Site institucional",
    },
    {
      id: "laboratorio", title: "Diagnóstico por Imagem", label: "Ver apresentação de Diagnóstico por Imagem",
      type: "Landing page", category: "Laboratório",
      description: "Landing page para um laboratório de diagnóstico por imagem, com apresentação de unidades, horários, convênios e chamadas para agendamento.",
      image: "assets/laboratorio-diagnostico.webp", width: 1280, height: 3514,
      scrollPreview: true, plan: "Landing page",
    },
    {
      id: "softec", title: "Softec", label: "Ver apresentação do Softec",
      type: "Landing page para software", category: "SaaS",
      description: "Uma referência de landing page para software. A proposta de valor aparece primeiro, com um CTA direto e uma prévia do produto logo abaixo.",
      image: "assets/softec.jpg", width: 1891, height: 947,
      alt: "Landing page Softec com título central, botão de demonstração e gráfico de dados.",
      linkText: "Abrir imagem original", plan: "Landing page",
    },
    {
      id: "neotix", title: "Neotix", label: "Ver apresentação do Neotix",
      type: "Site institucional de tecnologia", category: "Institucional",
      description: "Uma referência de site institucional de tecnologia, com navegação para várias páginas e uma chamada de contato em destaque. A prévia usa uma ilustração na área de imagem do modelo.",
      image: "assets/neotix.webp", width: 1280, height: 800,
      alt: "Modelo Neotix com menu institucional sobre fundo escuro e ilustração em vidro laranja.",
      linkText: "Abrir prévia em tamanho maior", plan: "Site institucional",
    },
    {
      id: "flowsa", title: "Flowsa", label: "Ver referência Flowsa",
      type: "Landing page", category: "SaaS",
      description: "Referência de landing page para software, com uma apresentação do produto e chamadas para demonstração.",
      image: "assets/flowsa-landing-page.webp", width: 706, height: 532,
      alt: "Landing page Flowsa em gradiente rosa e azul com prévia da interface.",
      plan: "Landing page",
    },
    {
      id: "keyville", title: "Keyville", label: "Ver referência Keyville",
      type: "Site institucional", category: "Imobiliário",
      description: "Referência de design imobiliário que reúne apresentação da marca, busca de imóveis e áreas para ofertas em destaque.",
      image: "assets/keyville-site-institucional.webp", width: 667, height: 445,
      alt: "Composição de páginas do modelo imobiliário Keyville.",
      plan: "Site institucional",
    },
    {
      id: "eldercare", title: "ElderCare", label: "Ver referência ElderCare",
      type: "Redesign", category: "Saúde",
      description: "Referência de redesign para serviços de cuidado, com destaque para a equipe, o atendimento e o agendamento.",
      image: "assets/eldercare-redesign.webp", width: 721, height: 480,
      alt: "Composição das telas do modelo ElderCare para serviços de cuidado.",
      plan: "Projeto sob medida",
    },
  ];

  const grid = document.querySelector("[data-project-limit]");
  const limit = grid.dataset.projectLimit ? Number(grid.dataset.projectLimit) : projects.length;
  const homePath = location.protocol === "file:" ? "index.html" : "./";
  const homeLink = document.querySelector("[data-home-link]");
  if (homeLink) homeLink.href = homePath;
  const inHome = Boolean(document.querySelector("#contact-form"));

  const dialog = document.querySelector(".project-dialog");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogDescription = document.querySelector("#dialog-description");
  const dialogImage = document.querySelector("#dialog-image");
  const dialogLink = document.querySelector("#dialog-link");
  const dialogCTA = document.querySelector("#dialog-cta");
  const scrollPreview = document.querySelector("#dialog-scroll-preview");
  const previewWindow = scrollPreview.querySelector(".project-scroll-window");
  const fullPage = previewWindow.querySelector(".project-full-page");
  const previewHint = document.querySelector("#scroll-preview-hint");
  const canAnimate = window.matchMedia("(min-width: 721px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  let previewFrame = 0;

  function updateHint() {
    previewHint.textContent = canAnimate.matches
      ? "Passe o mouse para percorrer a página ou role a prévia manualmente."
      : "Role dentro da prévia para ver a página completa.";
  }

  function showProject(project) {
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = [project.description, project.note].filter(Boolean).join(" ");
    dialogImage.hidden = Boolean(project.scrollPreview);
    scrollPreview.hidden = !project.scrollPreview;
    dialogLink.hidden = !project.linkText;
    if (project.scrollPreview) {
      fullPage.style.setProperty("--project-image", `url("${project.image}")`);
      fullPage.style.aspectRatio = project.width + " / " + project.height;
      previewWindow.setAttribute("aria-label", "Prévia da página " + project.title);
      updateHint();
    } else {
      dialogImage.src = project.image;
      dialogImage.alt = project.alt;
    }
    if (project.linkText) {
      dialogLink.href = project.image;
      dialogLink.firstChild.textContent = project.linkText + " ";
    } else {
      dialogLink.removeAttribute("href");
    }
    dialogCTA.dataset.plan = project.plan;
    dialogCTA.href = inHome ? "#contato" : homePath + "?projeto=" + encodeURIComponent(project.plan) + "#contato";
    dialog.showModal();
    if (project.scrollPreview) previewWindow.scrollTop = 0;
  }

  for (const project of projects.slice(0, limit)) {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    const cover = project.scrollPreview
      ? `<span class="project-cover" style="--project-image: url('${project.image}')"></span>`
      : `<img src="${project.image}" alt="" width="${project.width}" height="${project.height}" loading="lazy">`;
    card.innerHTML = `
      <button class="project-trigger" type="button" data-project="${project.id}" aria-haspopup="dialog" aria-label="${project.label}">
        <span class="project-art art-${project.id}"><span class="browser-frame">
          <span class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></span>${cover}
        </span><span class="art-arrow" data-icon="arrow-up"></span></span>
        <span class="project-caption"><span><strong>${project.title}</strong><small>${project.type}</small>${project.note ? `<small>${project.note}</small>` : ""}</span><span class="tag">${project.category}</span></span>
      </button>`;
    const trigger = card.querySelector("button");
    trigger.addEventListener("click", () => showProject(project));
    if (project.scrollPreview) {
      trigger.querySelector(".project-art").addEventListener("contextmenu", (event) => event.preventDefault());
    }
    grid.append(card);
  }

  function stopScroll() {
    cancelAnimationFrame(previewFrame);
    previewFrame = 0;
  }

  previewWindow.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || !canAnimate.matches) return;
    stopScroll();
    const start = performance.now();
    const initial = previewWindow.scrollTop;
    const speed = Math.max(180, previewWindow.clientWidth * .4);
    function scroll(now) {
      previewWindow.scrollTop = initial + Math.max(0, now - start) * speed / 1000;
      if (previewWindow.scrollTop < previewWindow.scrollHeight - previewWindow.clientHeight - 1) {
        previewFrame = requestAnimationFrame(scroll);
      }
    }
    previewFrame = requestAnimationFrame(scroll);
  });
  for (const event of ["pointerleave", "pointerdown", "wheel", "keydown"]) {
    previewWindow.addEventListener(event, stopScroll, { passive: true });
  }
  previewWindow.addEventListener("contextmenu", (event) => event.preventDefault());
  canAnimate.addEventListener("change", () => { stopScroll(); updateHint(); });
  dialog.addEventListener("close", stopScroll);
  dialogCTA.addEventListener("click", () => dialog.close());
})();
