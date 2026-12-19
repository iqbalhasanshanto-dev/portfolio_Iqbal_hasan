/* =========================================================
   PROJECT DATA (3 Engineering + 2 Design = 5 Projects)
   Ordered to match the Selected Work carousel sequence.
========================================================= */
const PROJECTS = [
  {
    slug: "centra",
    title: "Centra",
    category: "engineering",
    category_label: "Engineering",
    discipline: "FinTech App · Cross-Platform",
    year: "2026",
    client: "Open-Source Personal Finance",
    role: "Creator, Product Design & Engineering",
    summary:
      "Open-source, offline-first personal finance and budgeting app built for Android, iOS, and desktop — tracking every expense with speed and privacy.",
    stack: ["React 18", "TypeScript", "Supabase RLS", "Capacitor 8", "PWA", "Figma"],
    card_image: "assets/projects/cards/centra.png",
    hero_image: "assets/projects/screens/centra-hero.png",
    live_url: "https://usecentra.vercel.app/",
    github_url: "https://github.com/iqbalhasanshanto-dev/fintech-centra",
    figma_url: "",
    problem:
      "Most expense trackers lock personal financial data behind paywalls, require constant connectivity, or bury daily logging under cluttered menus.",
    approach:
      "Designed a cohesive dark and light UI system in Figma before shipping an offline-first architecture with React 18, TypeScript, and Supabase Row-Level Security — packaged across Android (APK), iOS (IPA), and desktop PWA via Capacitor 8.",
    outcome:
      "Shipped across five platforms with 390+ passing tests, direct one-click installs, and a live web app at usecentra.vercel.app.",
    visuals: [
      {
        src: "assets/projects/screens/centra-onboarding.png",
        title: "Onboarding & Category Setup",
        caption: "Five-step entry flow from splash screen to personalized spending categories.",
      },
      {
        src: "assets/projects/screens/centra-dark.png",
        title: "Dark Mode Core Experience",
        caption: "Balance overview, cash flow trend, category donut analysis, milestone goals, and security settings.",
      },
      {
        src: "assets/projects/screens/centra-light.png",
        title: "Light Mode System Parity",
        caption: "Full surface, contrast, and chart parity across light and dark modes.",
      },
      {
        src: "assets/projects/screens/centra-overview.png",
        title: "Complete 15-Screen UI Overview",
        caption: "Full system sheet across onboarding, dark mode, and light mode.",
      },
    ],
  },
  {
    slug: "outpost",
    title: "Outpost",
    category: "engineering",
    category_label: "Engineering",
    discipline: "Medical App · Offline AI",
    year: "2026",
    client: "AI Builders Hackathon — Healthcare",
    role: "Product Design, Full-Stack & Mobile Engineering",
    summary:
      "Offline-first, Bangla-first healthcare triage and navigation platform for rural Bangladesh with a deterministic WHO-cited safety engine.",
    stack: ["Flutter", "Drift / SQLite", "FastAPI", "FAISS RAG", "Next.js", "Figma"],
    card_image: "assets/projects/cards/outpost.png",
    hero_image: "assets/projects/screens/outpost-hero.png",
    live_url: "https://outpost.mdiqbalhasan-dev.workers.dev/",
    github_url: "https://github.com/iqbalhasanshanto-dev/outpost",
    figma_url: "",
    problem:
      "Patients in rural areas often face unreliable connectivity, language barriers, and delayed guidance when deciding whether symptoms require urgent care.",
    approach:
      "Paired a bilingual Bangla/English Flutter app and FastAPI + FAISS RAG backend with a deterministic RedFlagEngine citing WHO guidelines that AI cannot override, alongside a Next.js clinician review portal.",
    outcome:
      "Delivered end-to-end offline triage timelines, nearest-facility routing with emergency 999 guardrails, and a 45-vignette clinical safety evaluation dashboard.",
    visuals: [
      {
        src: "assets/projects/screens/outpost-intake.png",
        title: "Bilingual Intake & Home Care Guidance",
        caption: "Bangla-first onboarding, patient selection, offline symptom grid with voice input, and WHO-cited home care.",
      },
      {
        src: "assets/projects/screens/outpost-triage.png",
        title: "Severity, Red Flags & Offline Facility Map",
        caption: "Three-step severity check, emergency 999 escalation, same-day clinician referral, and saved Savar offline map.",
      },
      {
        src: "assets/projects/screens/outpost-overview.png",
        title: "Complete 10-Screen Triage System",
        caption: "End-to-end offline mobile interface designed for low-literacy and zero-signal environments.",
      },
    ],
  },
  {
    slug: "spokn",
    title: "Spokn",
    category: "engineering",
    category_label: "Engineering",
    discipline: "macOS Dictation · Local ML",
    year: "2026",
    client: "Spokn — Offline macOS Utility",
    role: "Creator, Product Design & Engineering",
    summary:
      "100% offline Apple Silicon macOS dictation app powered by local Parakeet MLX transcription — double-tap Right Command, speak, and paste anywhere.",
    stack: ["Swift / macOS", "Parakeet MLX", "Local LLM Cleanup", "React", "Netlify"],
    card_image: "assets/projects/cards/spokn.png",
    hero_image: "assets/projects/screens/spokn-hero.png",
    live_url: "https://spokn.netlify.app/",
    github_url: "https://github.com/iqbalhasanshanto-dev/Sopkn",
    figma_url: "",
    problem:
      "Cloud dictation tools add latency, require subscriptions, and send private voice notes to remote servers while cluttering the desktop.",
    approach:
      "Engineered a completely local Apple Silicon pipeline using parakeet-tdt-0.6b-v2 with optional on-device cleanup, wrapped in an unobtrusive floating pill and compact clipboard history.",
    outcome:
      "Shipped Spokn v1.2.2 with zero-cloud transcription, adaptive pill states across any wallpaper, and a dedicated distribution site at spokn.netlify.app.",
    visuals: [
      {
        src: "assets/projects/screens/spokn-pills.png",
        title: "Adaptive Floating Pill State Matrix",
        caption: "Legibility and waveform states tested across light, dark, and colorful macOS wallpapers.",
      },
      {
        src: "assets/projects/screens/spokn-desktop.png",
        title: "macOS Desktop Modes",
        caption: "Clipboard history drawer, compact voice bar, and two-finger quick action menu.",
      },
      {
        src: "assets/projects/screens/spokn-overview.png",
        title: "Complete Spokn Interface System",
        caption: "Full component specification combining pill states and desktop windows.",
      },
    ],
  },
  {
    slug: "centra-web",
    title: "Centra Web",
    category: "design",
    category_label: "Design",
    discipline: "Product Website · UI Design",
    year: "2026",
    client: "Centra Distribution",
    role: "Product Design & Front-End Engineering",
    summary:
      "Official download and product showcase website for Centra — guiding users directly to Android, iOS, macOS, Windows, and Linux builds without an app store.",
    stack: ["Figma", "React", "Vite", "Tailwind CSS", "Netlify"],
    card_image: "assets/projects/cards/centra-web.png",
    hero_image: "assets/projects/screens/centra-web-hero.png",
    live_url: "https://try-centra.netlify.app/",
    github_url: "",
    figma_url: "",
    problem:
      "Distributing an open-source multi-platform finance app outside traditional app stores requires immediate product clarity and effortless platform selection.",
    approach:
      "Designed a crisp light-surface editorial landing page anchored by a dark device preview, floating time-and-place callouts, and direct 5-platform download hierarchy.",
    outcome:
      "Live at try-centra.netlify.app as the primary visual showcase and installer hub for Centra across all five platforms.",
    visuals: [
      {
        src: "assets/projects/screens/centra-web-overview.png",
        title: "Hero Composition & Product Storytelling",
        caption: "Editorial headline paired with live balance mockup and location-aware spending callouts.",
      },
    ],
  },
  {
    slug: "arcana",
    title: "Arcana",
    category: "design",
    category_label: "Design",
    discipline: "Security Vault · UI/UX Design",
    year: "2026",
    client: "Concept Product Design System",
    role: "Lead UI/UX & Design Systems",
    summary:
      "End-to-end encrypted password and identity vault mobile app concept — designed in Figma with full dark and light mode parity, vault health scoring, and card scanning.",
    stack: ["Figma", "Design Systems", "Dark & Light Tokens", "Mobile Prototyping"],
    card_image: "assets/projects/cards/arcana.png",
    hero_image: "assets/projects/screens/arcana-hero.png",
    live_url: "",
    github_url: "",
    figma_url: "https://www.figma.com/design/xHcBT05jO9s23ogY8LA4pQ/Arcana?node-id=0-1&t=EKqXXJQSKDHEhx3i-1",
    problem:
      "Password managers often feel either intimidatingly clinical or visually dated, causing users to ignore weak-password alerts and avoid organizing sensitive cards and recovery codes.",
    approach:
      "Crafted a calm, high-contrast mobile design system in Figma pairing deep charcoal and warm off-white surfaces with electric lime status cues — covering vault health scoring (92/100), a 20-character generator, quick-add actions, and camera card capture.",
    outcome:
      "Delivered a complete 10-screen dark and light Figma system ready for engineering handoff, balancing security clarity with everyday speed.",
    visuals: [
      {
        src: "assets/projects/screens/arcana-dark.png",
        title: "Dark Mode Vault System",
        caption: "Splash screen, Security Center (92/100 vault health), Personal folder, password generator, and quick-add menu.",
      },
      {
        src: "assets/projects/screens/arcana-light.png",
        title: "Light Mode Parity & Card Scanner",
        caption: "Warm off-white vault list, categorized favorites, light generator, and camera card capture flow.",
      },
      {
        src: "assets/projects/screens/arcana-overview.png",
        title: "Complete 10-Screen Figma System",
        caption: "Full side-by-side comparison of dark and light mode token parity.",
      },
    ],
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
   HOME: SELECTED WORK 3-CARD CAROUSEL
========================================================= */
function initWorkCarousel() {
  const track = document.getElementById("workTrack");
  const viewport = document.getElementById("workViewport");
  const prevBtn = document.getElementById("workPrev");
  const nextBtn = document.getElementById("workNext");
  const prevMobile = document.getElementById("workPrevMobile");
  const nextMobile = document.getElementById("workNextMobile");
  const dotsWrap = document.getElementById("workDots");
  const counterEl = document.getElementById("workCounter");
  if (!track || !viewport) return;

  track.innerHTML = PROJECTS.map((project, index) => {
    const extLinks = [];
    if (project.live_url) {
      extLinks.push(
        `<a href="${escapeHtml(project.live_url)}" target="_blank" rel="noopener" class="label work-card__link">Live &#8599;</a>`,
      );
    }
    if (project.github_url) {
      extLinks.push(
        `<a href="${escapeHtml(project.github_url)}" target="_blank" rel="noopener" class="label work-card__link">GitHub &#8599;</a>`,
      );
    }
    if (project.figma_url) {
      extLinks.push(
        `<a href="${escapeHtml(project.figma_url)}" target="_blank" rel="noopener" class="label work-card__link">Figma &#8599;</a>`,
      );
    }

    return `
      <article class="work-card">
        <a href="project.html?slug=${encodeURIComponent(project.slug)}" class="work-card__poster-link">
          <img src="${escapeHtml(project.card_image)}" alt="${escapeHtml(project.title)} poster" class="work-card__poster" loading="lazy">
          <span class="label work-card__badge">${escapeHtml(project.category_label)}</span>
        </a>
        <div class="work-card__body">
          <div class="work-card__meta">
            <span class="label">${String(index + 1).padStart(2, "0")}</span>
            <span class="label">${escapeHtml(project.discipline)}</span>
          </div>
          <a href="project.html?slug=${encodeURIComponent(project.slug)}">
            <h3 class="work-card__title">${escapeHtml(project.title)}</h3>
          </a>
          <p class="work-card__summary">${escapeHtml(project.summary)}</p>
          <div class="work-card__actions">
            <div class="work-card__ext-group">
              ${extLinks.join("")}
            </div>
            <a href="project.html?slug=${encodeURIComponent(project.slug)}" class="label work-card__link work-card__link--primary">Case study &rarr;</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  let currentIndex = 0;

  function getCardsPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function getMaxIndex() {
    return Math.max(0, PROJECTS.length - getCardsPerView());
  }

  function renderDots(maxIndex) {
    if (!dotsWrap) return;
    const count = maxIndex + 1;
    dotsWrap.innerHTML = Array.from({ length: count }, (_, idx) => {
      const active = idx === currentIndex ? " is-active" : "";
      return `<button type="button" class="work-carousel__dot${active}" data-slide="${idx}" role="tab" aria-selected="${idx === currentIndex}" aria-label="Show slide ${idx + 1}"></button>`;
    }).join("");

    dotsWrap.querySelectorAll(".work-carousel__dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        currentIndex = Number(dot.getAttribute("data-slide")) || 0;
        updateCarousel();
      });
    });
  }

  function updateCarousel() {
    const perView = getCardsPerView();
    const maxIndex = getMaxIndex();
    currentIndex = Math.min(Math.max(0, currentIndex), maxIndex);

    const firstCard = track.querySelector(".work-card");
    if (firstCard) {
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || "24") || 24;
      const step = firstCard.getBoundingClientRect().width + gap;
      track.style.transform = `translate3d(${-currentIndex * step}px, 0, 0)`;
    }

    const atStart = currentIndex <= 0;
    const atEnd = currentIndex >= maxIndex;
    [prevBtn, prevMobile].forEach((b) => {
      if (b) b.disabled = atStart;
    });
    [nextBtn, nextMobile].forEach((b) => {
      if (b) b.disabled = atEnd;
    });

    if (counterEl) {
      const startNum = String(currentIndex + 1).padStart(2, "0");
      const endNum = String(Math.min(PROJECTS.length, currentIndex + perView)).padStart(2, "0");
      const totalNum = String(PROJECTS.length).padStart(2, "0");
      counterEl.textContent = perView === 1 ? `${startNum} / ${totalNum}` : `${startNum} – ${endNum} / ${totalNum}`;
    }

    renderDots(maxIndex);
  }

  function goPrev() {
    currentIndex -= 1;
    updateCarousel();
  }

  function goNext() {
    currentIndex += 1;
    updateCarousel();
  }

  if (prevBtn) prevBtn.addEventListener("click", goPrev);
  if (nextBtn) nextBtn.addEventListener("click", goNext);
  if (prevMobile) prevMobile.addEventListener("click", goPrev);
  if (nextMobile) nextMobile.addEventListener("click", goNext);

  // Touch swipe support
  let touchStartX = 0;
  viewport.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  viewport.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        if (dx < 0) goNext();
        else goPrev();
      }
    },
    { passive: true },
  );

  // Keyboard navigation when carousel is in view / focused
  const carouselEl = document.getElementById("workCarousel");
  if (carouselEl) {
    carouselEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    });
  }

  window.addEventListener("resize", updateCarousel);
  updateCarousel();
}

/* =========================================================
   WORK ARCHIVE PAGE (work.html) WITH ALL / ENGINEERING / DESIGN FILTER
========================================================= */
function initWorkArchive() {
  const grid = document.getElementById("archiveGrid");
  const filterWrap = document.getElementById("archiveFilters");
  if (!grid) return;

  function renderGrid(filter = "all") {
    const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    grid.innerHTML = items
      .map(
        (project) => `
      <article class="archive-card">
        <a href="project.html?slug=${encodeURIComponent(project.slug)}" class="archive-card__cover-link">
          <div class="archive-card__media">
            <img src="${escapeHtml(project.hero_image)}" alt="${escapeHtml(project.title)} interface showcase" loading="lazy">
            <span class="label archive-card__badge">${escapeHtml(project.category_label)}</span>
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
            ${
              project.figma_url
                ? `<a href="${escapeHtml(project.figma_url)}" target="_blank" rel="noopener" class="label archive-card__link">Figma &#8599;</a>`
                : ""
            }
            <a href="project.html?slug=${encodeURIComponent(project.slug)}" class="label archive-card__link">Details &rarr;</a>
          </div>
        </div>
      </article>`,
      )
      .join("");
  }

  if (filterWrap) {
    filterWrap.querySelectorAll(".archive-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        filterWrap.querySelectorAll(".archive-filter").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderGrid(filter);
      });
    });
  }

  renderGrid("all");
}

/* =========================================================
   LIGHTBOX (project.html)
========================================================= */
function initLightbox() {
  const modal = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightboxImg");
  const capEl = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  if (!modal || !imgEl || !capEl) return null;

  function open(src, caption) {
    imgEl.src = src;
    imgEl.alt = caption || "Project screen";
    capEl.textContent = caption || "";
    modal.classList.remove("is-hidden-el");
    document.body.classList.add("has-lightbox");
  }

  function close() {
    modal.classList.add("is-hidden-el");
    document.body.classList.remove("has-lightbox");
    imgEl.src = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("is-hidden-el")) close();
  });

  return { open, close };
}

/* =========================================================
   PROJECT CASE STUDY PAGE (project.html)
========================================================= */
function initProjectPage() {
  const container = document.getElementById("caseMain");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const currentIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.slug === slug),
  );
  const project = PROJECTS[currentIdx] || PROJECTS[0];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  document.title = `${project.title} — Iqbal Hasan`;

  const metaItems = [
    { label: "Context", value: project.client },
    { label: "Year", value: project.year },
    { label: "Track", value: project.category_label },
    { label: "Discipline", value: project.discipline },
    { label: "Role", value: project.role },
    { label: "Stack & Tools", value: (project.stack || []).join(" · ") },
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
    {
      label: "Figma",
      value: project.figma_url
        ? `<a href="${escapeHtml(project.figma_url)}" target="_blank" rel="noopener">Open Figma file &#8599;</a>`
        : "",
      isHtml: true,
    },
  ].filter((m) => Boolean(m.value));

  const visualsHTML = (project.visuals || []).length
    ? `
      <div class="case-visuals">
        <div class="case-visuals__header">
          <h2 class="label text-graphite">Visuals &amp; UI System</h2>
          <span class="label text-graphite">Click any frame to inspect</span>
        </div>
        <div class="case-visuals__stack">
          ${project.visuals
            .map(
              (item) => `
            <figure class="case-visual">
              <button type="button" class="case-visual__btn" data-zoom-src="${escapeHtml(item.src)}" data-zoom-caption="${escapeHtml(`${item.title} — ${item.caption}`)}">
                <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy">
              </button>
              <figcaption class="case-visual__caption">
                <span class="case-visual__title">${escapeHtml(item.title)}</span>
                <span class="label case-visual__note">${escapeHtml(item.caption)}</span>
              </figcaption>
            </figure>`,
            )
            .join("")}
        </div>
      </div>`
    : "";

  container.innerHTML = `
    <div class="case-hero">
      <div class="container">
        <div class="case-hero__nav">
          <a href="index.html" class="label case-hero__back">&larr; Home</a>
          <a href="work.html" class="label case-hero__back">All work</a>
        </div>
        <div class="case-hero__eyebrow">
          <span class="label case-hero__tag">${escapeHtml(project.category_label)}</span>
          <span class="label text-graphite">${escapeHtml(project.discipline)}</span>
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
          ${
            project.figma_url
              ? `<a href="${escapeHtml(project.figma_url)}" target="_blank" rel="noopener" class="label case-hero__btn case-hero__btn--solid">Open in Figma &#8599;</a>`
              : ""
          }
        </div>
      </div>
    </div>

    <div class="case-cover">
      <div class="case-cover__frame" data-zoom-src="${escapeHtml(project.hero_image)}" data-zoom-caption="${escapeHtml(`${project.title} — Interface Showcase`)}">
        <img src="${escapeHtml(project.hero_image)}" alt="${escapeHtml(project.title)} interface showcase" class="case-cover__img">
      </div>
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
          <div class="case-section">
            <h2 class="label text-graphite case-section__title">The problem</h2>
            <p class="case-section__body">${escapeHtml(project.problem)}</p>
          </div>
          <div class="case-section">
            <h2 class="label text-graphite case-section__title">The approach</h2>
            <p class="case-section__body">${escapeHtml(project.approach)}</p>
          </div>
        </div>

        ${visualsHTML}

        <div class="case-sections">
          <div class="case-section">
            <h2 class="label text-graphite case-section__title">The outcome</h2>
            <p class="case-section__body">${escapeHtml(project.outcome)}</p>
          </div>
        </div>

        <div class="case-next">
          <a href="project.html?slug=${encodeURIComponent(nextProject.slug)}" class="case-next__link">
            <span class="label text-graphite">Next project &rarr;</span>
            <span class="case-next__title">${escapeHtml(nextProject.title)}</span>
          </a>
          <a href="index.html#contact" class="label case-cta__btn">Start a conversation &rarr;</a>
        </div>
      </div>
    </div>
  `;

  const lightbox = initLightbox();
  if (lightbox) {
    container.querySelectorAll("[data-zoom-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lightbox.open(
          trigger.getAttribute("data-zoom-src"),
          trigger.getAttribute("data-zoom-caption"),
        );
      });
    });
  }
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
    initWorkCarousel();
    initContactForm();
  } else if (page === "work") {
    initWorkArchive();
  } else if (page === "project") {
    initProjectPage();
  }
});
