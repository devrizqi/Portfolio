(() => {
  const state = {
    lang: localStorage.getItem("portfolio_lang") || "id",
    theme: localStorage.getItem("portfolio_theme") || "light"
  };

  const $ = (selector) => document.querySelector(selector);

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] ?? obj.id ?? "";
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    $("#theme-icon").textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    $("#lang-label").textContent = state.lang.toUpperCase();

    const ui = PORTFOLIO_DATA.ui[state.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.getAttribute("data-i18n").split(".");
      let val = ui;
      for (const key of path) {
        val = val?.[key];
      }
      if (typeof val === "string") {
        el.textContent = val;
      }
    });
  }

  function renderHeroAndProfile() {
    const { profile } = PORTFOLIO_DATA;
    const ui = PORTFOLIO_DATA.ui[state.lang];

    $("#nav-brand-name").textContent = profile.fullName;
    $("#hero-greeting").textContent = ui.hero.greeting;
    $("#hero-name").textContent = profile.fullName;
    $("#hero-role").textContent = t(profile.role);
    $("#hero-headline").textContent = t(profile.headline);
    $("#hero-motto").textContent = t(profile.motto);
    $("#hero-avatar").src = profile.avatar;
    $("#hero-download-cv").href = profile.cvFile;
    $("#cv-download-btn").href = profile.cvFile;
    $("#footer-name").textContent = profile.fullName;

    const emailEl = $("#contact-email");
    emailEl.textContent = profile.email;
    emailEl.href = `mailto:${profile.email}`;

    const githubEl = $("#contact-github");
    githubEl.textContent = profile.githubUsername;
    githubEl.href = profile.githubUrl;
  }

  function renderAboutAndEducation() {
    const { profile, education } = PORTFOLIO_DATA;
    const aboutContainer = $("#about-paragraphs");
    aboutContainer.innerHTML = "";
    (profile.about[state.lang] || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      aboutContainer.appendChild(p);
    });

    const factsContainer = $("#quick-facts");
    factsContainer.innerHTML = "";
    profile.quickFacts.forEach((fact) => {
      const div = document.createElement("div");
      div.className = "fact-item";
      div.innerHTML = `
        <span class="fact-label"></span>
        <span class="fact-value"></span>
      `;
      div.querySelector(".fact-label").textContent = t(fact.label);
      div.querySelector(".fact-value").textContent = t(fact.value);
      factsContainer.appendChild(div);
    });

    const eduContainer = $("#education-list");
    eduContainer.innerHTML = "";
    education.forEach((item) => {
      const div = document.createElement("div");
      div.className = "timeline-item";
      div.innerHTML = `
        <span class="badge"></span>
        <h4></h4>
        <p class="meta-text"></p>
        <p class="desc-text"></p>
      `;
      div.querySelector(".badge").textContent = t(item.period);
      div.querySelector("h4").textContent = item.school;
      div.querySelector(".meta-text").textContent = t(item.level);
      div.querySelector(".desc-text").textContent = t(item.description);
      eduContainer.appendChild(div);
    });
  }

  function renderExperiencesAndAchievements() {
    const expContainer = $("#experience-list");
    expContainer.innerHTML = "";
    PORTFOLIO_DATA.experiences.forEach((exp) => {
      const card = document.createElement("article");
      card.className = "card stack-card";
      card.innerHTML = `
        <span class="badge"></span>
        <h4></h4>
        <p class="meta-text"></p>
        <p class="desc-text"></p>
      `;
      card.querySelector(".badge").textContent = t(exp.type);
      card.querySelector("h4").textContent = t(exp.title);
      card.querySelector(".meta-text").textContent = t(exp.period);
      card.querySelector(".desc-text").textContent = t(exp.description);
      expContainer.appendChild(card);
    });

    const achContainer = $("#achievement-list");
    achContainer.innerHTML = "";
    PORTFOLIO_DATA.achievements.forEach((ach) => {
      const card = document.createElement("article");
      card.className = "card stack-card";
      card.innerHTML = `
        <span class="badge"></span>
        <h4></h4>
        <p class="meta-text"></p>
        <p class="desc-text"></p>
      `;
      card.querySelector(".badge").textContent = `${t(ach.badge)} • ${t(ach.year)}`;
      card.querySelector("h4").textContent = t(ach.title);
      card.querySelector(".meta-text").textContent = ach.place;
      card.querySelector(".desc-text").textContent = t(ach.description);
      achContainer.appendChild(card);
    });
  }

  function isPdfFile(path) {
    return /\.pdf(\?.*)?$/i.test(path);
  }

  function renderCertificates() {
    const container = $("#certificates-list");
    const ui = PORTFOLIO_DATA.ui[state.lang].sections;
    container.innerHTML = "";

    PORTFOLIO_DATA.certificates.forEach((cert) => {
      const card = document.createElement("article");
      card.className = "card";

      if (isPdfFile(cert.file)) {
        const pdfBox = document.createElement("div");
        pdfBox.className = "cert-pdf-badge";
        pdfBox.innerHTML = `<span>📄 PDF</span><small>${cert.year}</small>`;
        card.appendChild(pdfBox);
      } else {
        const img = document.createElement("img");
        img.className = "cert-thumb";
        img.src = cert.file;
        img.alt = t(cert.title);
        img.loading = "lazy";
        card.appendChild(img);
      }

      const title = document.createElement("h4");
      title.style.margin = "0 0 0.25rem";
      title.textContent = t(cert.title);

      const sub = document.createElement("p");
      sub.className = "meta-text";
      sub.textContent = t(cert.subtitle);

      const actions = document.createElement("div");
      actions.className = "card-actions";

      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "btn btn-primary btn-sm";
      viewBtn.textContent = ui.viewCertBtn;
      viewBtn.addEventListener("click", () => openCertificateModal(cert));

      actions.appendChild(viewBtn);
      card.append(title, sub, actions);
      container.appendChild(card);
    });
  }

  function renderSkills() {
    const techContainer = $("#tech-skills-list");
    techContainer.innerHTML = "";
    PORTFOLIO_DATA.skills.technical.forEach((skill) => {
      const div = document.createElement("div");
      div.className = "skill-chip";
      div.innerHTML = `<strong></strong><span></span>`;
      div.querySelector("strong").textContent = skill.name;
      div.querySelector("span").textContent = t(skill.level);
      techContainer.appendChild(div);
    });

    const softContainer = $("#soft-skills-list");
    softContainer.innerHTML = "";
    PORTFOLIO_DATA.skills.soft.forEach((skill) => {
      const div = document.createElement("div");
      div.className = "timeline-item";
      div.innerHTML = `<h4></h4><p></p>`;
      div.querySelector("h4").textContent = skill.name;
      div.querySelector("p").textContent = t(skill.detail);
      softContainer.appendChild(div);
    });
  }

  function renderProjects() {
    const container = $("#projects-list");
    const ui = PORTFOLIO_DATA.ui[state.lang].sections;
    container.innerHTML = "";

    PORTFOLIO_DATA.projects.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "card";

      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = t(proj.status);

      const h4 = document.createElement("h4");
      h4.style.margin = "0 0 0.4rem";
      h4.textContent = t(proj.title);

      const desc = document.createElement("p");
      desc.className = "meta-text";
      desc.textContent = t(proj.description);

      const tagsRow = document.createElement("div");
      tagsRow.className = "tags-row";
      proj.tags.forEach((tagText) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = tagText;
        tagsRow.appendChild(span);
      });

      card.append(badge, h4, desc, tagsRow);

      if (proj.demoUrl || proj.repoUrl) {
        const actions = document.createElement("div");
        actions.className = "card-actions";
        if (proj.demoUrl) {
          const demo = document.createElement("a");
          demo.className = "btn btn-primary btn-sm";
          demo.href = proj.demoUrl;
          demo.textContent = ui.demo;
          if (proj.demoUrl !== "#") {
            demo.target = "_blank";
            demo.rel = "noopener noreferrer";
          }
          actions.appendChild(demo);
        }
        if (proj.repoUrl) {
          const repo = document.createElement("a");
          repo.className = "btn btn-secondary btn-sm";
          repo.href = proj.repoUrl;
          repo.target = "_blank";
          repo.rel = "noopener noreferrer";
          repo.textContent = ui.repo;
          actions.appendChild(repo);
        }
        card.appendChild(actions);
      }

      container.appendChild(card);
    });
  }

  function openCertificateModal(cert) {
    $("#cert-modal-title").textContent = t(cert.title);
    $("#cert-modal-subtitle").textContent = `${t(cert.subtitle)} • ${cert.year}`;
    $("#cert-open-tab").href = cert.file;
    $("#cert-download-link").href = cert.file;

    const viewer = $("#cert-viewer-container");
    viewer.innerHTML = "";

    if (isPdfFile(cert.file)) {
      const iframe = document.createElement("iframe");
      iframe.src = cert.file;
      iframe.title = t(cert.title);
      viewer.appendChild(iframe);
    } else {
      const img = document.createElement("img");
      img.src = cert.file;
      img.alt = t(cert.title);
      viewer.appendChild(img);
    }

    $("#cert-modal").classList.add("open");
    $("#cert-modal").setAttribute("aria-hidden", "false");
  }

  function renderCvPreview() {
    const { profile, education, experiences, achievements, certificates, skills } = PORTFOLIO_DATA;
    const sheet = $("#cv-sheet-content");
    const isId = state.lang === "id";

    sheet.innerHTML = `
      <div class="cv-sheet-header">
        <h2>${profile.fullName}</h2>
        <p style="margin:0 0 0.35rem;font-weight:600;color:#334155;">${t(profile.role)}</p>
        <p style="margin:0;font-size:0.9rem;color:#475569;">${profile.location} • ${profile.email} • GitHub: ${profile.githubUsername}</p>
      </div>
      <div class="cv-sheet-section">
        <h4>${isId ? "Profil Singkat" : "Profile"}</h4>
        <p style="margin:0;">${(profile.about[state.lang] || []).join(" ")}</p>
        <p style="margin:0.4rem 0 0;font-style:italic;color:#475569;">${t(profile.motto)}</p>
      </div>
      <div class="cv-sheet-section">
        <h4>${isId ? "Pendidikan" : "Education"}</h4>
        <ul>
          ${education.map((e) => `<li><strong>${e.school}</strong> (${t(e.period)}) — ${t(e.level)}</li>`).join("")}
        </ul>
      </div>
      <div class="cv-sheet-section">
        <h4>${isId ? "Organisasi & Public Speaking" : "Organization & Public Speaking"}</h4>
        <ul>
          ${experiences.map((ex) => `<li><strong>${t(ex.title)}</strong> (${t(ex.period)}) — ${t(ex.description)}</li>`).join("")}
        </ul>
      </div>
      <div class="cv-sheet-section">
        <h4>${isId ? "Prestasi & Sertifikat" : "Achievements & Certificates"}</h4>
        <ul>
          ${achievements.map((a) => `<li><strong>${t(a.title)}</strong> — ${t(a.badge)} (${a.place}, ${t(a.year)})</li>`).join("")}
          ${certificates.map((c) => `<li><strong>${t(c.title)}</strong> — ${c.issuer} (${c.year})</li>`).join("")}
        </ul>
      </div>
      <div class="cv-sheet-section">
        <h4>${isId ? "Keahlian" : "Skills"}</h4>
        <p style="margin:0;"><strong>Technical:</strong> ${skills.technical.map((s) => s.name).join(", ")}</p>
        <p style="margin:0.3rem 0 0;"><strong>Soft Skills:</strong> ${skills.soft.map((s) => s.name).join(", ")}</p>
      </div>
    `;
  }

  function openCvModal() {
    renderCvPreview();
    $("#cv-modal").classList.add("open");
    $("#cv-modal").setAttribute("aria-hidden", "false");
  }

  function closeModal(modalEl) {
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function renderAll() {
    applyStaticTranslations();
    renderHeroAndProfile();
    renderAboutAndEducation();
    renderExperiencesAndAchievements();
    renderCertificates();
    renderSkills();
    renderProjects();
  }

  function initEvents() {
    $("#lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "id" ? "en" : "id";
      localStorage.setItem("portfolio_lang", state.lang);
      renderAll();
    });

    $("#theme-toggle").addEventListener("click", () => {
      applyTheme(state.theme === "light" ? "dark" : "light");
    });

    $("#mobile-menu-btn").addEventListener("click", () => {
      $("#nav-links").classList.toggle("open");
    });

    $("#nav-links").querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => $("#nav-links").classList.remove("open"));
    });

    $("#hero-preview-cv").addEventListener("click", openCvModal);
    $("#cv-preview-btn").addEventListener("click", openCvModal);
    $("#cv-print-btn").addEventListener("click", () => window.print());

    $("#copy-email-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
        showToast(PORTFOLIO_DATA.ui[state.lang].sections.copiedToast);
      } catch {
        showToast(PORTFOLIO_DATA.profile.email);
      }
    });

    ["#cert-modal", "#cv-modal"].forEach((id) => {
      const modal = $(id);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    $("#cert-modal-close").addEventListener("click", () => closeModal($("#cert-modal")));
    $("#cv-modal-close").addEventListener("click", () => closeModal($("#cv-modal")));
    $("#cv-modal-close-btn").addEventListener("click", () => closeModal($("#cv-modal")));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal($("#cert-modal"));
        closeModal($("#cv-modal"));
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(state.theme);
    renderAll();
    initEvents();
  });
})();
