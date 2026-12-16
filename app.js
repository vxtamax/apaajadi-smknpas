/**
 * ============================================================
 * SMKN PASIRIAN — INTERACTIVE APP LOGIC + GOOGLE SHEETS SYNC
 * ============================================================
 */

const ICONS = {
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>`,
  "map-pin": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect></svg>`,
  palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><circle cx="9" cy="10" r="1"></circle><circle cx="15" cy="10" r="1"></circle><circle cx="12" cy="15" r="1"></circle></svg>`,
  video: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2"></rect></svg>`,
  wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a2 2 0 1 0 2.8 2.8l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.8-2.8 2.1-2.1z"></path></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"></rect><line x1="9" y1="8" x2="9.01" y2="8"></line><line x1="15" y1="8" x2="15.01" y2="8"></line><line x1="9" y1="13" x2="9.01" y2="13"></line><line x1="15" y1="13" x2="15.01" y2="13"></line></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path></svg>`,
  trending: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`,
  calculator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="12" x2="8.01" y2="12"></line><line x1="12" y1="12" x2="12.01" y2="12"></line><line x1="16" y1="12" x2="16.01" y2="12"></line></svg>`,
  clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M9 14l2 2 4-4"></path></svg>`,
};

const SOCIAL_ACCENTS = {
  instagram: "icon-3d-pink",
  youtube: "icon-3d-red",
  globe: "icon-3d-blue",
  mail: "icon-3d-amber",
  "map-pin": "icon-3d-emerald",
};

let toastTimeout;

function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-message");
  toastMsg.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

async function copyToClipboard(text, label = "Tautan disalin!") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const temp = document.createElement("input");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(label);
  }
}

function initScrollTopBar() {
  const topBar = document.getElementById("top-bar");
  const onScroll = () => {
    topBar.classList.toggle("scrolled", window.scrollY > 14);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initTheme() {
  const saved = localStorage.getItem("smknpas-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("smknpas-theme", next);
  });
}

function attach3DTilt(elements) {
  elements.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = ((y / rect.height) - 0.5) * -6;
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function initProfile() {
  document.getElementById("school-badge").textContent = SCHOOL_CONFIG.badge;
  document.getElementById("school-name").textContent = SCHOOL_CONFIG.name;
  document.getElementById("school-handle").textContent = SCHOOL_CONFIG.handle;
  document.getElementById("footer-address").textContent = SCHOOL_CONFIG.address;
  document.getElementById("year").textContent = new Date().getFullYear();

  const logoImg = document.getElementById("school-logo");
  const avatarWrapper = document.getElementById("avatar-wrapper");
  logoImg.src = SCHOOL_CONFIG.logoUrl;
  logoImg.addEventListener("error", () => {
    avatarWrapper.classList.add("no-logo");
  });

  // Hero video & kinetic headline
  const hero = SCHOOL_CONFIG.hero;
  document.getElementById("hero-headline-start").textContent = hero.headlineStart;
  document.getElementById("hero-subtitle").textContent = hero.subtitle;
  const ctaEl = document.getElementById("hero-cta");
  ctaEl.href = hero.ctaHref;
  ctaEl.querySelector("span").textContent = hero.ctaText;

  const videoEl = document.getElementById("hero-video");
  if (videoEl && hero.videoUrl) {
    videoEl.src = hero.videoUrl;
    videoEl.poster = hero.videoPoster || "";
  }

  const kineticEl = document.getElementById("kinetic-word");
  if (kineticEl && hero.headlineKinetic && hero.headlineKinetic.length > 1) {
    let wordIdx = 0;
    setInterval(() => {
      kineticEl.classList.add("swap");
      setTimeout(() => {
        wordIdx = (wordIdx + 1) % hero.headlineKinetic.length;
        kineticEl.textContent = hero.headlineKinetic[wordIdx];
        kineticEl.classList.remove("swap");
      }, 260);
    }, 2600);
  }
}

const RUMPUN_ICON_COLOR = {
  Teknologi: "blue",
  Kreatif: "purple",
  Teknik: "amber",
  Bisnis: "emerald",
};

let activeRumpun = "Semua";

function renderMajorFilters() {
  const filtersEl = document.getElementById("major-filters");
  const tabs = ["Semua", "Teknologi", "Kreatif", "Teknik", "Bisnis"];

  filtersEl.innerHTML = tabs
    .map(
      (tab) => `
      <button
        type="button"
        class="chip ${tab === activeRumpun ? "active" : ""}"
        role="tab"
        aria-selected="${tab === activeRumpun}"
        data-rumpun="${tab}"
      >
        ${tab}
      </button>
    `
    )
    .join("");

  filtersEl.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRumpun = btn.getAttribute("data-rumpun");
      renderMajorFilters();
      renderMajorsGrid();
    });
  });
}

function renderMajorsGrid() {
  const majorsEl = document.getElementById("bento-majors-container");
  const list =
    activeRumpun === "Semua"
      ? SCHOOL_CONFIG.majors
      : SCHOOL_CONFIG.majors.filter((m) => m.rumpun === activeRumpun);

  majorsEl.innerHTML = list
    .map(
      (m) => `
      <div class="major-card rumpun-${m.rumpun.toLowerCase()}">
        <div class="icon-3d icon-3d-${RUMPUN_ICON_COLOR[m.rumpun] || "blue"}">
          ${ICONS[m.icon] || ICONS.globe}
        </div>
        <div style="flex: 1; min-width: 0;">
          <span class="major-code">${m.code} • ${m.rumpun}</span>
          <h3 class="major-name">${m.name}</h3>
          <p class="major-prospect">${m.prospect}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function renderBentoSection() {
  const statsEl = document.getElementById("bento-stats-container");
  statsEl.innerHTML = SCHOOL_CONFIG.stats
    .map(
      (s) => `
      <div class="stat-box stat-${s.accent}">
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `
    )
    .join("");

  renderMajorFilters();
  renderMajorsGrid();

  const worksEl = document.getElementById("bento-works-container");
  worksEl.innerHTML = SCHOOL_CONFIG.studentWorks
    .map(
      (w) => `
      <div class="work-card">
        <span class="work-tag">${w.tag}</span>
        <h3 class="work-title">${w.title}</h3>
        <p class="work-desc">${w.desc}</p>
      </div>
    `
    )
    .join("");
}

// ---------- Interactive Quiz: Tes Minat Jurusan ----------
let quizStep = 0;
let quizScores = { tech: 0, creative: 0, engineering: 0, business: 0 };

function renderQuiz() {
  const container = document.getElementById("quiz-container");
  const questions = SCHOOL_CONFIG.quizQuestions;

  if (quizStep >= questions.length) {
    const topCluster = Object.keys(quizScores).reduce((a, b) =>
      quizScores[a] >= quizScores[b] ? a : b
    );
    const res = SCHOOL_CONFIG.quizResults[topCluster];
    const waMsg = `Halo Admin SPMB SMKN Pasirian, hasil Tes Minat Jurusan saya adalah: ${res.majors.join(" / ")}. Saya ingin tahu info pendaftarannya!`;
    const waUrl = `https://wa.me/${SCHOOL_CONFIG.serviceInfo.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;

    container.innerHTML = `
      <span class="quiz-result-badge">Hasil Tes Minat Kamu</span>
      <h3 class="quiz-result-title">${res.title}</h3>
      <div class="quiz-result-majors">
        ${res.majors.map((m) => `<span class="quiz-major-pill">${m}</span>`).join("")}
      </div>
      <p class="quiz-result-desc">${res.desc}</p>
      <div class="quiz-result-actions">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="quiz-btn-primary">
          Daftar / Tanya Jurusan Ini
        </a>
        <button type="button" id="quiz-share-btn" class="quiz-btn-secondary">Bagikan Hasil</button>
        <button type="button" id="quiz-reset-btn" class="quiz-btn-secondary">Ulangi</button>
      </div>
    `;

    document.getElementById("quiz-reset-btn").addEventListener("click", () => {
      quizStep = 0;
      quizScores = { tech: 0, creative: 0, engineering: 0, business: 0 };
      renderQuiz();
    });

    document.getElementById("quiz-share-btn").addEventListener("click", () => {
      const shareText = `Hasil Tes Minat Jurusan SMKN Pasirian aku: ${res.title} (${res.majors.join(", ")}). Cek punya kamu di ${window.location.href}`;
      copyToClipboard(shareText, "Hasil kuis disalin! Siap dibagikan ke teman.");
    });
    return;
  }

  const current = questions[quizStep];
  const progress = Math.round(((quizStep + 1) / questions.length) * 100);

  container.innerHTML = `
    <div class="quiz-progress-row">
      <span>Pertanyaan ${quizStep + 1} dari ${questions.length}</span>
      <span>${progress}%</span>
    </div>
    <div class="quiz-progress-bar">
      <div class="quiz-progress-fill" style="width: ${progress}%;"></div>
    </div>
    <h3 class="quiz-question">${current.question}</h3>
    <div class="quiz-options">
      ${current.options
        .map(
          (opt) => `
          <button type="button" class="quiz-option-btn" data-cluster="${opt.cluster}">
            ${opt.label}
          </button>
        `
        )
        .join("")}
    </div>
  `;

  container.querySelectorAll(".quiz-option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cluster = btn.getAttribute("data-cluster");
      quizScores[cluster] = (quizScores[cluster] || 0) + 1;
      quizStep += 1;
      renderQuiz();
    });
  });
}

function renderPartnersAndAlumni() {
  const marquee = document.getElementById("partners-marquee");
  const doubled = [...SCHOOL_CONFIG.partners, ...SCHOOL_CONFIG.partners];
  marquee.innerHTML = doubled
    .map((p) => `<span class="partner-pill">${p}</span>`)
    .join("");

  const alumniEl = document.getElementById("alumni-container");
  alumniEl.innerHTML = SCHOOL_CONFIG.alumni
    .map(
      (a) => `
      <article class="alumni-card">
        <div class="alumni-head">
          <div class="alumni-avatar icon-3d-${a.accent}">${a.initial}</div>
          <div>
            <div class="alumni-name">${a.name}</div>
            <div class="alumni-major">${a.major}</div>
          </div>
        </div>
        <div class="alumni-role">${a.role}</div>
        <p class="alumni-quote">"${a.quote}"</p>
      </article>
    `
    )
    .join("");
}

function renderInternalLinks() {
  const container = document.getElementById("internal-links-container");
  if (!container || !SCHOOL_CONFIG.internalLinks) return;

  container.innerHTML = SCHOOL_CONFIG.internalLinks
    .map(
      (item, idx) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="link-card" style="--i: ${idx};">
        <div class="icon-3d icon-3d-${item.accent}">
          ${ICONS[item.icon] || ICONS.clipboard}
        </div>
        <div class="link-content">
          <div class="link-title">${item.title}</div>
          <div class="link-subtitle">${item.subtitle}</div>
        </div>
        <div class="link-actions">
          <button
            type="button"
            class="copy-mini-btn"
            data-copy-url="${item.url}"
            data-copy-title="${item.title}"
            aria-label="Salin tautan ${item.title}"
            title="Salin tautan"
          >
            ${ICONS.copy}
          </button>
          <span class="link-arrow" aria-hidden="true">${ICONS.chevron}</span>
        </div>
      </a>
    `
    )
    .join("");

  container.querySelectorAll(".copy-mini-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      copyToClipboard(btn.getAttribute("data-copy-url"), `Link "${btn.getAttribute("data-copy-title")}" disalin!`);
    });
  });

  attach3DTilt(container.querySelectorAll(".link-card"));
}

function initMainTabs() {
  const tabBtns = document.querySelectorAll(".main-tab-btn");
  const panels = {
    tautan: document.getElementById("tab-tautan"),
    jurusan: document.getElementById("tab-jurusan"),
    kuis: document.getElementById("tab-kuis"),
  };

  const switchTab = (tabName) => {
    tabBtns.forEach((b) => {
      const isActive = b.getAttribute("data-tab") === tabName;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    Object.entries(panels).forEach(([key, panel]) => {
      if (!panel) return;
      const isActive = key === tabName;
      panel.hidden = !isActive;
      panel.classList.toggle("active", isActive);
    });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });

  // Hero CTA "Cek Jurusan Cocok" otomatis buka Tab Tes Minat
  const heroCta = document.getElementById("hero-cta");
  if (heroCta) {
    heroCta.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab("kuis");
      panels.kuis.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function renderFAQ() {
  // FAQ sekarang terpusat rapi di pop-up Tanya Minpas 24/7 agar halaman HP super ringkas
}

function initFloatingWA() {
  const btn = document.getElementById("floating-wa");
  const modal = document.getElementById("minpas-modal");
  const closeBtn = document.getElementById("minpas-close");
  const body = document.getElementById("minpas-body");
  const footer = document.getElementById("minpas-footer");

  const renderMinpasContent = () => {
    const info = SCHOOL_CONFIG.serviceInfo;
    const openNow = isSchoolOpenWIB(info.openHour, info.closeHour);
    const waUrl = `https://wa.me/${info.whatsappNumber}?text=${encodeURIComponent(info.whatsappText)}`;

    body.innerHTML = `
      <div id="minpas-answer" class="minpas-answer-box">
        Halo! Saya <strong>Minpas</strong>. Pilih pertanyaan di bawah untuk langsung dapat jawaban cepat 24/7.
      </div>
      ${SCHOOL_CONFIG.faqs
        .map(
          (item, i) => `
          <button type="button" class="minpas-q-btn" data-faq-idx="${i}">
            ${item.q}
          </button>
        `
        )
        .join("")}
    `;

    body.querySelectorAll(".minpas-q-btn").forEach((qBtn) => {
      qBtn.addEventListener("click", () => {
        body.querySelectorAll(".minpas-q-btn").forEach((b) => b.classList.remove("active"));
        qBtn.classList.add("active");
        const idx = Number(qBtn.getAttribute("data-faq-idx"));
        const ans = document.getElementById("minpas-answer");
        ans.innerHTML = `<strong>${SCHOOL_CONFIG.faqs[idx].q}</strong><br/><br/>${SCHOOL_CONFIG.faqs[idx].a}`;
      });
    });

    footer.innerHTML = openNow
      ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="contact-btn contact-btn-wa">${ICONS.whatsapp} Lanjut Chat WhatsApp Admin</a>`
      : `<button type="button" class="contact-btn contact-btn-wa is-disabled" disabled>${ICONS.whatsapp} Chat WA Admin (Tutup)</button>
         <span class="minpas-wa-note">Layanan WA & Email aktif ${info.days}, ${info.hours}</span>`;
  };

  btn.onclick = () => {
    renderMinpasContent();
    modal.hidden = false;
  };

  closeBtn.onclick = () => {
    modal.hidden = true;
  };

  modal.onclick = (e) => {
    if (e.target === modal) modal.hidden = true;
  };
}

function renderAnnouncement() {
  const banner = document.getElementById("announcement-banner");
  const ann = SCHOOL_CONFIG.announcement;
  if (!ann || !ann.active) {
    banner.hidden = true;
    return;
  }

  banner.hidden = false;
  banner.innerHTML = `
    <div class="announcement-left">
      <span class="announcement-tag">${ann.tag}</span>
      <span class="announcement-text">${ann.text}</span>
    </div>
    ${
      ann.ctaUrl
        ? `<a href="${ann.ctaUrl}" target="_blank" rel="noopener noreferrer" class="announcement-cta">${ann.ctaText || "Buka"} →</a>`
        : ""
    }
  `;
}

function renderMainLinks() {
  const container = document.getElementById("main-links-container");
  container.innerHTML = SCHOOL_CONFIG.mainLinks
    .map(
      (item, idx) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="link-card ${item.featured ? "featured" : ""}" style="--i: ${idx};">
        <div class="icon-3d icon-3d-${item.accent}">
          ${ICONS[item.icon] || ICONS.globe}
        </div>
        <div class="link-content">
          <div class="link-title">${item.title}</div>
          <div class="link-subtitle">${item.subtitle}</div>
        </div>
        <div class="link-actions">
          <button
            type="button"
            class="copy-mini-btn"
            data-copy-url="${item.url}"
            data-copy-title="${item.title}"
            aria-label="Salin tautan ${item.title}"
            title="Salin tautan"
          >
            ${ICONS.copy}
          </button>
          <span class="link-arrow" aria-hidden="true">${ICONS.chevron}</span>
        </div>
      </a>
    `
    )
    .join("");

  container.querySelectorAll(".copy-mini-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      copyToClipboard(btn.getAttribute("data-copy-url"), `Link "${btn.getAttribute("data-copy-title")}" disalin!`);
    });
  });

  attach3DTilt(container.querySelectorAll(".link-card"));
}

function renderActiveEvent() {
  const section = document.getElementById("gdrive-section");
  const container = document.getElementById("active-event-container");
  const ev = SCHOOL_CONFIG.activeEvent;

  if (!ev || !ev.active) {
    section.hidden = true;
    return;
  }

  section.hidden = false;
  container.innerHTML = `
    <a href="${ev.url}" target="_blank" rel="noopener noreferrer" class="event-spotlight">
      <div class="spotlight-header">
        <div class="icon-3d icon-3d-amber">
          ${ICONS.folder}
        </div>
        <div style="flex: 1; min-width: 0;">
          <div class="spotlight-badges">
            <span class="live-badge">${ev.badge}</span>
            ${ev.date ? `<span class="meta-pill">${ev.date}</span>` : ""}
            ${ev.fileCount ? `<span class="meta-pill">${ev.fileCount}</span>` : ""}
          </div>
          <h3 class="spotlight-title">${ev.title}</h3>
          <p class="spotlight-desc">${ev.description}</p>
        </div>
      </div>
      <div class="spotlight-footer">
        <button
          type="button"
          class="copy-mini-btn"
          id="copy-gdrive-btn"
          aria-label="Salin link Google Drive"
          title="Salin link Google Drive"
        >
          ${ICONS.copy}
        </button>
        <span class="spotlight-cta-btn">
          Buka Google Drive ${ICONS.external}
        </span>
      </div>
    </a>
  `;

  const copyBtn = document.getElementById("copy-gdrive-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      copyToClipboard(ev.url, "Link Google Drive event disalin!");
    });
  }

  attach3DTilt(container.querySelectorAll(".event-spotlight"));
}

function isSchoolOpenWIB(openHour, closeHour) {
  const nowWIB = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
  const day = nowWIB.getDay(); // 0 = Minggu, 6 = Sabtu
  const hour = nowWIB.getHours();
  return day >= 1 && day <= 5 && hour >= openHour && hour < closeHour;
}

function renderServiceCard() {
  const container = document.getElementById("service-card-container");
  const info = SCHOOL_CONFIG.serviceInfo;
  const openNow = isSchoolOpenWIB(info.openHour, info.closeHour);
  const waUrl = `https://wa.me/${info.whatsappNumber}?text=${encodeURIComponent(info.whatsappText)}`;

  container.innerHTML = `
    <div class="service-card">
      <div class="service-top">
        <div class="service-hours-info">
          <span class="service-label">Jam Layanan Sekolah</span>
          <span class="service-time">${info.days} • ${info.hours}</span>
        </div>
        <span class="open-status ${openNow ? "is-open" : "is-closed"}">
          ${openNow ? "Sedang Buka" : "Di Luar Jam Layanan"}
        </span>
      </div>
      <div class="quick-contact-actions">
        <a href="${openNow ? waUrl : "#"}" ${openNow ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'} class="contact-btn contact-btn-wa ${openNow ? "" : "is-disabled"}" data-service-btn="true">
          ${ICONS.whatsapp} Chat WhatsApp Admin
        </a>
        <a href="${openNow ? `mailto:${info.email}` : "#"}" ${openNow ? "" : 'aria-disabled="true"'} class="contact-btn contact-btn-email ${openNow ? "" : "is-disabled"}" data-service-btn="true">
          ${ICONS.mail} Kirim Email Resmi
        </a>
      </div>
    </div>
  `;

  if (!openNow) {
    container.querySelectorAll('[data-service-btn="true"]').forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`Layanan aktif ${info.days}, ${info.hours}`);
      });
    });
  }
}

function renderSocials() {
  const container = document.getElementById("socials-container");
  container.innerHTML = SCHOOL_CONFIG.socials
    .map(
      (s) => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-btn ${SOCIAL_ACCENTS[s.icon] || "icon-3d-blue"}" aria-label="${s.name}" title="${s.name}">
        ${ICONS[s.icon] || ICONS.globe}
      </a>
    `
    )
    .join("");
}

function initShareButton() {
  const shareBtn = document.getElementById("share-btn");
  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: `${SCHOOL_CONFIG.name} — Official Links`,
      text: SCHOOL_CONFIG.tagline,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled
      }
    } else {
      copyToClipboard(window.location.href, "Link halaman disalin!");
    }
  });
}

// Parser CSV ringan untuk Google Sheets (format 2 kolom: key,value)
function parseSimpleCsv(csvText) {
  const map = {};
  const lines = csvText.split(/\r?\n/).filter(Boolean);
  for (const line of lines) {
    const idx = line.indexOf(",");
    if (idx === -1) continue;
    const key = line.slice(0, idx).replace(/^"|"$/g, "").trim();
    const val = line.slice(idx + 1).replace(/^"|"$/g, "").replace(/""/g, '"').trim();
    if (key) map[key] = val;
  }
  return map;
}

async function syncFromGoogleSheet() {
  if (!SCHOOL_CONFIG.googleSheetCsvUrl) return;
  try {
    const res = await fetch(SCHOOL_CONFIG.googleSheetCsvUrl, { cache: "no-store" });
    if (!res.ok) return;
    const data = parseSimpleCsv(await res.text());

    if (data.announcement_active !== undefined) {
      SCHOOL_CONFIG.announcement.active = data.announcement_active.toLowerCase() === "true";
    }
    if (data.announcement_tag) SCHOOL_CONFIG.announcement.tag = data.announcement_tag;
    if (data.announcement_text) SCHOOL_CONFIG.announcement.text = data.announcement_text;
    if (data.announcement_cta_text) SCHOOL_CONFIG.announcement.ctaText = data.announcement_cta_text;
    if (data.announcement_cta_url) SCHOOL_CONFIG.announcement.ctaUrl = data.announcement_cta_url;

    if (data.event_active !== undefined) {
      SCHOOL_CONFIG.activeEvent.active = data.event_active.toLowerCase() === "true";
    }
    if (data.event_badge) SCHOOL_CONFIG.activeEvent.badge = data.event_badge;
    if (data.event_title) SCHOOL_CONFIG.activeEvent.title = data.event_title;
    if (data.event_date) SCHOOL_CONFIG.activeEvent.date = data.event_date;
    if (data.event_file_count) SCHOOL_CONFIG.activeEvent.fileCount = data.event_file_count;
    if (data.event_description) SCHOOL_CONFIG.activeEvent.description = data.event_description;
    if (data.event_url) SCHOOL_CONFIG.activeEvent.url = data.event_url;

    if (data.wa_number) SCHOOL_CONFIG.serviceInfo.whatsappNumber = data.wa_number;
    if (data.supervisi_url) {
      const sup = SCHOOL_CONFIG.internalLinks.find((l) => l.id === "supervisi");
      if (sup) sup.url = data.supervisi_url;
    }

    renderAnnouncement();
    renderMainLinks();
    renderInternalLinks();
    renderActiveEvent();
    renderServiceCard();
    initFloatingWA();
  } catch (err) {
    console.warn("Google Sheets sync skipped, using default data.js:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initScrollTopBar();
  initTheme();
  initProfile();
  renderAnnouncement();
  renderMainLinks();
  renderInternalLinks();
  renderActiveEvent();
  renderBentoSection();
  renderQuiz();
  renderPartnersAndAlumni();
  renderServiceCard();
  renderSocials();
  initMainTabs();
  initFloatingWA();
  initShareButton();
  syncFromGoogleSheet();
});
