/* =========================================================
   PROJECT DATA
   Edit this array to add, reorder, or refine case studies.
========================================================= */
const PROJECTS = [
  {
    slug: "centra",
    title: "Centra",
    discipline: "FinTech App · Web",
    year: "2026",
    client: "Open-Source Personal Finance",
    role: "Creator, Product Design & Engineering",
    summary:
      "Open-source, offline-first personal finance and budgeting app built for Android, iOS, and desktop — tracking every expense with speed and privacy.",
    stack: ["React 18", "TypeScript", "Supabase RLS", "Capacitor 8", "PWA"],
    logo_url: "assets/projects/logos/centra-logo.svg",
    logo_bg: "#0e0e0e",
    logo_pad: "22%",
    live_url: "https://usecentra.vercel.app/",
    github_url: "https://github.com/iqbalhasanshanto-dev/fintech-centra",
    problem:
      "Most expense trackers lock personal financial data behind paywalls, require constant connectivity, or bury daily logging under cluttered menus.",
    approach:
      "Built an offline-first architecture with React, TypeScript, and Supabase Row-Level Security, packaged across Android (APK), iOS (IPA), and desktop PWA via Capacitor 8.",
    outcome:
      "Shipped across five platforms with 390+ passing tests, direct one-click installs, and a live web app at usecentra.vercel.app.",
  },
  {
    slug: "outpost",
    title: "Outpost",
    discipline: "Medical App · AI",
    year: "2026",
    client: "AI Builders Hackathon — Healthcare",
    role: "Full-Stack & Mobile Engineering",
    summary:
      "Offline-first, Bangla-first healthcare triage and navigation platform for rural Bangladesh with a deterministic WHO-cited safety engine.",
    stack: ["Flutter", "Drift / SQLite", "FastAPI", "FAISS RAG", "Next.js"],
    logo_url: "assets/projects/logos/outpost-logo.png",
    logo_bg: "#0e0e0e",
    logo_pad: "20%",
    live_url: "https://outpost.mdiqbalhasan-dev.workers.dev/",
    github_url: "https://github.com/iqbalhasanshanto-dev/outpost",
    problem:
      "Patients in rural areas often face unreliable connectivity, language barriers, and delayed guidance when deciding whether symptoms require urgent care.",
    approach:
      "Paired a Flutter mobile app and FastAPI + FAISS RAG backend with a deterministic RedFlagEngine citing WHO guidelines that AI cannot override, alongside a Next.js clinician review portal.",
    outcome:
      "Delivered end-to-end smart triage timelines, nearest-facility routing with emergency guardrails, and a 45-vignette clinical safety evaluation dashboard.",
  },
  {
    slug: "terramatch",
    title: "TerraMatch",
    discipline: "NASA Space Apps · Web",
    year: "2026",
    client: "NASA Space Apps Challenge 2026",
    role: "Team Lead & Frontend Developer",
    summary:
      "Planetary analog explorer identifying Earth locations that match permanent Moon base and Mars mission environments using live NASA and Earth-observation data.",
    stack: ["React 19", "Vite", "Leaflet", "Tailwind CSS", "Node.js", "MongoDB"],
    logo_url: "assets/projects/logos/terramatch-logo.jpg",
    logo_bg: "#070c18",
    logo_pad: "6%",
    live_url: "https://terramatch-vu-nexus.vercel.app/",
    github_url: "https://github.com/iqbalhasanshanto-dev/TerraMatch",
    problem:
      "Evaluating Earth testbeds for lunar and Martian missions requires cross-referencing scattered climate, elevation, and planetary datasets.",
    approach:
      "Led a 6-member team to build an interactive flat 2D whole-world map (EPSG:4326) integrating NASA POWER Climatology, Open-Meteo Elevation, and Esri World Imagery.",
    outcome:
      "Shipped a live analog matching platform for the 2026 NASA Space Apps Challenge at terramatch-vu-nexus.vercel.app.",
  },
  {
    slug: "centra-web",
    title: "Centra Web",
    discipline: "Download Website",
    year: "2026",
    client: "Centra Distribution",
    role: "Design & Front-End Engineering",
    summary:
      "Official download and showcase website for Centra — guiding users directly to Android, iOS, macOS, Windows, and Linux builds without an app store.",
    stack: ["React", "Vite", "Tailwind CSS", "Netlify"],
    logo_url: "assets/projects/logos/centra-web-logo.webp",
    logo_bg: "#0e0e0e",
    logo_pad: "18%",
    live_url: "https://try-centra.netlify.app/",
    github_url: "",
    problem:
      "Distributing an open-source multi-platform finance app outside traditional app stores requires crystal-clear platform detection and install instructions.",
    approach:
      "Designed a focused product landing page highlighting Centra's hourly and location-aware expense tracking with direct platform downloads.",
    outcome:
      "Live at try-centra.netlify.app as the primary entry point for downloading Centra across all five platforms.",
  },
  {
    slug: "spokn-web",
    title: "Spokn Web",
    discipline: "Download Website",
    year: "2026",
    client: "Spokn — Offline macOS Dictation",
    role: "Design & Front-End Engineering",
    summary:
      "Companion website for Spokn, a 100% offline Apple Silicon macOS dictation app powered by local Parakeet MLX transcription.",
    stack: ["React", "Vite", "Tailwind CSS", "Netlify"],
    logo_url: "assets/projects/logos/spokn-logo.png",
    logo_bg: "#000000",
    logo_pad: "16%",
    live_url: "https://spokn.netlify.app/",
    github_url: "",
    problem:
      "Communicating how a local, privacy-first macOS dictation utility works — double-tap Right Command, speak, and paste — in seconds.",
    approach:
      "Crafted a dark, restrained product site with clear visual demonstrations, Apple Silicon requirements, and a direct installer guide.",
    outcome:
      "Published at spokn.netlify.app to distribute Spokn v1.2.2 and document its offline MLX workflow.",
  },
];

/* =========================================================
   HELPERS
========================================================= */
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLogoStageHTML(project, sizeClass = "") {
  const bg = project.logo_bg || "#0e0e0e";
  const pad = project.logo_pad || "18%";
  return `
    <div class="logo-stage ${sizeClass}" style="background-color: ${escapeHtml(bg)}; padding: ${escapeHtml(pad)};">
      <img src="${escapeHtml(project.logo_url)}" alt="${escapeHtml(project.title)} logo" loading="lazy">
    </div>
  `;
}

/* =========================================================
   HEADER ALWAYS-VISIBLE WITH GRADIENT ON SCROLL
========================================================= */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const isHome = document.body.getAttribute("data-page") === "home";
  const update = () => {
    const scrolled = !isHome ? window.scrollY > 8 : window.scrollY > 24;
    header.classList.toggle("is-scrolled", scrolled);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* =========================================================
   HERO INTERACTIVE SPLIT (desktop mouse move)
========================================================= */
function initHeroSplit() {
  const hero = document.getElementById("hero");
  const panel = document.getElementById("heroSplitPanel");
  if (!hero || !panel) return;

  const clamp = (val) => Math.min(58, Math.max(42, val));

  hero.addEventListener("mousemove", (event) => {
    const rect = hero.getBoundingClientRect();
    const pct = clamp(((event.clientX - rect.left) / rect.width) * 100);
    panel.style.setProperty("--hero-split", `${pct.toFixed(2)}%`);
  });
}

/* =========================================================
   HOME: SELECTED WORK INDEX + FLOATING CURSOR PREVIEW
========================================================= */
function initWorkIndex() {
  const list = document.getElementById("workList");
  const preview = document.getElementById("workPreview");
  if (!list) return;

  list.innerHTML = PROJECTS.map(
    (project, index) => `
      <li class="work-item" data-slug="${escapeHtml(project.slug)}">
        <a href="project.html?slug=${encodeURIComponent(project.slug)}" class="work-row__main">
          <span class="label work-row__num">${String(index + 1).padStart(2, "0")}</span>
          <span class="work-row__logo" style="background-color: ${escapeHtml(project.logo_bg || "#0e0e0e")};">
            <img src="${escapeHtml(project.logo_url)}" alt="${escapeHtml(project.title)} logo" loading="lazy">
          </span>
          <span class="work-row__title">${escapeHtml(project.title)}</span>
        </a>
        <span class="label work-row__discipline">${escapeHtml(project.discipline)}</span>
        <span class="work-cell">
          ${
            project.live_url
              ? `<a href="${escapeHtml(project.live_url)}" target="_blank" rel="noopener" class="label work-item__ext">Live &#8599;</a>`
              : `<span class="label work-item__empty">&mdash;</span>`
          }
        </span>
        <span class="work-cell">
          ${
            project.github_url
              ? `<a href="${escapeHtml(project.github_url)}" target="_blank" rel="noopener" class="label work-item__ext">GitHub &#8599;</a>`
              : `<span class="label work-item__empty">&mdash;</span>`
          }
        </span>
      </li>`,
  ).join("");

  if (!preview) return;

  let activeSlug = null;

  list.addEventListener("mousemove", (e) => {
    preview.style.left = `${e.clientX}px`;
    preview.style.top = `${e.clientY}px`;
  });

  list.addEventListener("mouseleave", () => {
    activeSlug = null;
    preview.classList.remove("is-visible");
  });

  list.querySelectorAll(".work-item").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      const slug = item.getAttribute("data-slug");
      if (slug === activeSlug) return;
      const project = PROJECTS.find((p) => p.slug === slug);
      if (!project) return;
      activeSlug = slug;
      preview.innerHTML = renderLogoStageHTML(project, "logo-stage--preview");
      preview.classList.add("is-visible");
    });
  });
}

/* =========================================================
   WORK ARCHIVE PAGE (work.html)
========================================================= */
function initWorkArchive() {
  const grid = document.getElementById("archiveGrid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map(
    (project) => `
      <article class="archive-card">
        <a href="project.html?slug=${encodeURIComponent(project.slug)}" class="archive-card__cover-link">
          <div class="archive-card__media">
            ${renderLogoStageHTML(project, "logo-stage--card")}
          </div>
          <div class="archive-card__head">
            <h2 class="archive-card__title">${escapeHtml(project.title)}</h2>
            <span class="label text-graphite">${escapeHtml(project.year)}</span>
          </div>
        </a>
        <p class="archive-card__summary">${escapeHtml(project.summary)}</p>
        <div class="archive-card__footer">
          <span class="label archive-card__discipline">${escapeHtml(project.discipline)}</span>
          <div class="archive-card__actions">
            ${
              project.live_url
                ? `<a href="${escapeHtml(project.live_url)}" target="_blank" rel="noopener" class="label archive-card__link">Live &#8599;</a>`
                : ""
            }
            ${
              project.github_url
                ? `<a href="${escapeHtml(project.github_url)}" target="_blank" rel="noopener" class="label archive-card__link">GitHub &#8599;</a>`
                : ""
            }
            <a href="project.html?slug=${encodeURIComponent(project.slug)}" class="label archive-card__link">Details &rarr;</a>
          </div>
        </div>
      </article>`,
  ).join("");
}

/* =========================================================
   PROJECT CASE STUDY PAGE (project.html)
========================================================= */
function initProjectPage() {
  const container = document.getElementById("caseMain");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const project = PROJECTS.find((p) => p.slug === slug) || PROJECTS[0];

  document.title = `${project.title} — Iqbal Hasan`;

  const metaItems = [
    { label: "Context", value: project.client },
    { label: "Year", value: project.year },
    { label: "Discipline", value: project.discipline },
    { label: "Role", value: project.role },
    { label: "Stack", value: (project.stack || []).join(" · ") },
    {
      label: "Live",
      value: project.live_url
        ? `<a href="${escapeHtml(project.live_url)}" target="_blank" rel="noopener">${escapeHtml(project.live_url.replace(/^https?:\/\//, "").replace(/\/$/, ""))} &#8599;</a>`
        : "",
      isHtml: true,
    },
    {
      label: "GitHub",
      value: project.github_url
        ? `<a href="${escapeHtml(project.github_url)}" target="_blank" rel="noopener">${escapeHtml(project.github_url.replace(/^https?:\/\/github\.com\//, ""))} &#8599;</a>`
        : "",
      isHtml: true,
    },
  ].filter((m) => Boolean(m.value));

  const sections = [
    { title: "The problem", body: project.problem },
    { title: "The approach", body: project.approach },
    { title: "The outcome", body: project.outcome },
  ].filter((s) => Boolean(s.body));

  container.innerHTML = `
    <div class="case-hero">
      <div class="container">
        <div class="case-hero__nav">
          <a href="index.html" class="label case-hero__back">&larr; Home</a>
        </div>
        <h1 class="case-hero__title">${escapeHtml(project.title)}</h1>
        <p class="case-hero__summary">${escapeHtml(project.summary)}</p>
        <div class="case-hero__actions">
          ${
            project.live_url
              ? `<a href="${escapeHtml(project.live_url)}" target="_blank" rel="noopener" class="label case-hero__btn case-hero__btn--solid">Visit live site &#8599;</a>`
              : ""
          }
          ${
            project.github_url
              ? `<a href="${escapeHtml(project.github_url)}" target="_blank" rel="noopener" class="label case-hero__btn">View on GitHub &#8599;</a>`
              : ""
          }
        </div>
      </div>
    </div>

    <div class="case-cover">
      ${renderLogoStageHTML(project, "logo-stage--case")}
    </div>

    <div class="case-body">
      <div class="container">
        <dl class="case-meta">
          ${metaItems
            .map(
              (item) => `
            <div class="case-meta__item">
              <dt class="label text-graphite">${escapeHtml(item.label)}</dt>
              <dd>${item.isHtml ? item.value : escapeHtml(item.value)}</dd>
            </div>`,
            )
            .join("")}
        </dl>

        <div class="case-sections">
          ${sections
            .map(
              (sec) => `
            <div class="case-section">
              <h2 class="label text-graphite case-section__title">${escapeHtml(sec.title)}</h2>
              <p class="case-section__body">${escapeHtml(sec.body)}</p>
            </div>`,
            )
            .join("")}
        </div>

        <div class="case-cta">
          <p class="case-cta__copy">Building something similar? I'd like to hear about it.</p>
          <a href="index.html#contact" class="label case-cta__btn">Start a conversation &rarr;</a>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   CONTACT FORM (front-end confirmation state)
========================================================= */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const sent = document.getElementById("contactSent");
  const resetBtn = document.getElementById("contactReset");
  const submitBtn = document.getElementById("contactSubmit");
  if (!form || !sent) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }
    setTimeout(() => {
      form.reset();
      form.classList.add("is-hidden-el");
      sent.classList.remove("is-hidden-el");
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send enquiry";
      }
    }, 300);
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      sent.classList.add("is-hidden-el");
      form.classList.remove("is-hidden-el");
    });
  }
}

/* =========================================================
   BOOT
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initHeaderScroll();

  const page = document.body.getAttribute("data-page");
  if (page === "home") {
    initHeroSplit();
    initWorkIndex();
    initContactForm();
  } else if (page === "work") {
    initWorkArchive();
  } else if (page === "project") {
    initProjectPage();
  }
});
