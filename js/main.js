const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Icon Library ---- */
const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>`,
  medal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  badge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  graduation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`
};

/* ---- Fill Core Content from DATA ---- */
$("summary").textContent = DATA.summary;
$("about-text").textContent = DATA.about;
$("cv").href = DATA.cv;
$("year").textContent = new Date().getFullYear();
$("email-text").textContent = DATA.email;

const photo = $("photo");
photo.src = DATA.photo;
photo.onerror = () => {
  photo.onerror = null;
  photo.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#141b35'/><text x='50' y='64' font-size='44' text-anchor='middle' fill='#8b7bff' font-family='sans-serif' font-weight='800'>DB</text></svg>`);
};

$("socials").innerHTML = [
  ["GitHub", DATA.github, ICONS.github],
  DATA.linkedin && ["LinkedIn", DATA.linkedin, ICONS.linkedin],
  ["Email", "mailto:" + DATA.email, ICONS.mail]
].filter(Boolean).map(([n, u, icon]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${icon}<span>${esc(n)}</span></a>`).join("");

$("contact-links").innerHTML = [
  ["GitHub ↗", DATA.github],
  DATA.linkedin && ["LinkedIn ↗", DATA.linkedin],
  ["Download CV ↓", DATA.cv]
].filter(Boolean).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join("");

/* ---- Stats Bento ---- */
const statIcons = [ICONS.graduation, ICONS.trophy, ICONS.rocket];
$("stats").innerHTML = DATA.stats.map((s, i) => `
  <div class="stat spotlight">
    <div>
      <b data-n="${s.n}" data-dec="${s.dec}">0</b>
      <span>${esc(s.l)}</span>
    </div>
    <span class="stat-icon" aria-hidden="true">${statIcons[i % statIcons.length]}</span>
  </div>`).join("");

/* ---- Kinetic Tech Marquee ---- */
(() => {
  const items = [
    ...Object.values(DATA.skills).flat().slice(0, 12),
    "Cipher AI 1st Prize",
    "CGPA 9.1 / 10",
    "Aptibyte Champion"
  ];
  const row = items.map(t => `<span class="marquee-item"><span>${esc(t)}</span><span class="m-sep">✦</span></span>`).join("");
  $("marquee-track").innerHTML = row + row;
})();

/* ---- About Services ---- */
$("services").innerHTML = DATA.services.map((s, i) => `
  <div class="card service-card spotlight">
    <span class="svc-num">0${i + 1}</span>
    <div>
      <h3>${esc(s.t)}</h3>
      <p>${esc(s.d)}</p>
    </div>
  </div>`).join("");

/* ---- Skills Matrix ---- */
const skillMeta = {
  Frontend: { icon: ICONS.code, accent: "var(--cyan)" },
  Backend: { icon: ICONS.server, accent: "var(--violet)" },
  AI: { icon: ICONS.cpu, accent: "var(--rose)" },
  Tools: { icon: ICONS.wrench, accent: "var(--gold)" }
};
$("skill-groups").innerHTML = Object.entries(DATA.skills).map(([g, l]) => {
  const m = skillMeta[g] || { icon: ICONS.code, accent: "var(--violet)" };
  return `
    <div class="card skill-card spotlight" style="--accent:${m.accent}">
      <div class="skill-head">
        <div class="skill-title-wrap">
          <span class="skill-icon" aria-hidden="true">${m.icon}</span>
          <h3>${esc(g)}</h3>
        </div>
        <span class="skill-count">${l.length} tools</span>
      </div>
      <div class="pills">${l.map(x => `<span>${esc(x)}</span>`).join("")}</div>
    </div>`;
}).join("");

/* ---- Pointer Spotlight Helper ---- */
function bindCardSpotlight(scope = document) {
  if (reduceMotion) return;
  scope.querySelectorAll(".spotlight").forEach(el => {
    if (el.dataset.spotBound) return;
    el.dataset.spotBound = "1";
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
      el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
    });
  });
}

/* ---- Projects Showcase ---- */
function renderProjects(f) {
  const list = DATA.projects.filter(p => f === "all" || p.type === f);
  const grid = $("project-grid");
  grid.innerHTML = list.map((p, i) => `
    <article class="proj spotlight ${p.featured && f === "all" ? "featured" : ""}" data-project-id="${esc(p.id)}">
      <div class="proj-inner">
        <div class="cover" style="background:linear-gradient(135deg,hsl(${p.hue[0]} 74% 44%),hsl(${p.hue[1]} 78% 36%))">
          <div class="cover-top">
            <span class="cover-badge">${p.featured ? "★ Featured · " : ""}${esc(p.type)}</span>
            <span class="cover-index">0${i + 1}</span>
          </div>
          <span class="cover-title">${esc(p.name)}</span>
        </div>
        <div class="body">
          <span class="proj-tag">${esc(p.tag)}</span>
          <p>${esc(p.desc)}</p>
          <div class="pills">${p.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>
          ${p.links.length ? `<div class="links">${p.links.map(l => `<a href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])} ↗</a>`).join("")}</div>` : ""}
        </div>
      </div>
    </article>`).join("");
  bindCardSpotlight(grid);
}
renderProjects("all");

const projFilters = $("filters");
const projTabButtons = [...projFilters.querySelectorAll('[role="tab"]')];
function setProjTab(target) {
  projTabButtons.forEach(b => {
    const active = b === target;
    b.classList.toggle("on", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderProjects(target.dataset.f);
}
projFilters.addEventListener("click", e => {
  const b = e.target.closest('[role="tab"]');
  if (b) setProjTab(b);
});

/* ---- Achievements, Certificates & Interactive Plaque Modal ---- */
const achs = DATA.achievements || [];
const certs = DATA.certificates || [];
const exps = DATA.experience || [];

(() => {
  const firsts = achs.filter(a => a.tier === "gold").length;
  const honors = achs.length;
  const pills = [
    `<span class="sum-pill gold"><span class="dot"></span><strong>${firsts}</strong> First Prizes</span>`,
    `<span class="sum-pill bronze"><span class="dot"></span><strong>${honors}</strong> Major Honors</span>`,
    `<span class="sum-pill violet"><span class="dot"></span><strong>${exps.length}</strong> Internship</span>`
  ];
  if (certs.length) pills.push(`<span class="sum-pill"><span class="dot"></span><strong>${certs.length}</strong> Certificate${certs.length === 1 ? "" : "s"}</span>`);
  $("ach-summary").innerHTML = pills.join("");
})();

function bindTiltSpotlight(container) {
  if (reduceMotion) return;
  container.querySelectorAll(".ach-card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      card.style.setProperty("--ry", ((px - 0.5) * 6).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - py) * 5).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
}

function jumpToProject(projectId) {
  const allTab = projTabButtons.find(b => b.dataset.f === "all");
  if (allTab) setProjTab(allTab);
  const el = document.querySelector(`[data-project-id="${CSS.escape(projectId)}"]`);
  if (!el) return;
  el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  el.classList.remove("proj-highlight");
  void el.offsetWidth;
  el.classList.add("proj-highlight");
  setTimeout(() => el.classList.remove("proj-highlight"), 1800);
}

const modal = $("award-modal");
function openAwardModal(item) {
  $("modal-plaque").className = `plaque tier-${esc(item.tier || "violet")}`;
  $("modal-icon").innerHTML = ICONS[item.icon] || ICONS.trophy;
  $("modal-rank").textContent = item.rank;
  $("modal-issuer").textContent = item.issuer;
  $("modal-title").textContent = item.title;
  $("modal-meta").textContent = item.meta || "";
  $("modal-desc").textContent = item.summary;
  $("modal-highlights").innerHTML = (item.highlights || []).map(h => `<li>${esc(h)}</li>`).join("");

  const actions = [];
  if (item.projectId) {
    actions.push(`<button type="button" class="btn primary" id="modal-proj-btn">View ${esc(item.projectLabel || "Project")} →</button>`);
  }
  actions.push(`<button type="button" class="btn" id="modal-copy-btn">Copy Summary</button>`);
  if (DATA.linkedin) {
    actions.push(`<a class="btn ghost" href="${esc(DATA.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);
  }
  $("modal-actions").innerHTML = actions.join("");

  if (item.projectId) {
    $("modal-proj-btn").onclick = () => { modal.close(); jumpToProject(item.projectId); };
  }
  $("modal-copy-btn").onclick = async e => {
    const btn = e.currentTarget;
    const text = `${item.rank} — ${item.title} (${item.issuer}). ${item.summary}`;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied!";
    } catch (_) {
      btn.textContent = "Ready to share";
    }
    setTimeout(() => { if ($("modal-copy-btn")) $("modal-copy-btn").textContent = "Copy Summary"; }, 1800);
  };

  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}

$("modal-close").onclick = () => modal.close();
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

function renderAchievements(filter) {
  const achGrid = $("ach-grid");
  const certSection = $("cert-section");
  const showCerts = filter === "all" || filter === "certificates";
  const showAchs = filter !== "certificates";
  const filtered = showAchs ? achs.filter(a => filter === "all" || a.category === filter) : [];

  achGrid.hidden = !showAchs || filtered.length === 0;
  certSection.hidden = !showCerts;

  achGrid.innerHTML = filtered.map(a => `
    <button type="button" class="ach-card tier-${esc(a.tier)}" data-ach-id="${esc(a.id)}" aria-label="Inspect ${esc(a.rank)} — ${esc(a.title)}">
      <div class="ach-card-top">
        <span class="ach-badge">${esc(a.rank)}</span>
        <span class="ach-icon-wrap" aria-hidden="true">${ICONS[a.icon] || ICONS.trophy}</span>
      </div>
      <div class="ach-body">
        <h3>${esc(a.title)}</h3>
        <span class="ach-issuer">${esc(a.issuer)}</span>
        <p class="ach-desc">${esc(a.summary)}</p>
      </div>
      <div class="ach-highlights">${(a.highlights || []).slice(0, 2).map(h => `<span>${esc(h)}</span>`).join("")}</div>
      <div class="ach-foot">
        <span class="ach-meta">${esc(a.meta)}</span>
        <span class="ach-cta">Inspect plaque ↗</span>
      </div>
    </button>`).join("");

  achGrid.querySelectorAll("[data-ach-id]").forEach(btn => {
    btn.onclick = () => {
      const found = achs.find(x => x.id === btn.dataset.achId);
      if (found) openAwardModal(found);
    };
  });
  bindTiltSpotlight(achGrid);

  const certCards = [];
  certs.forEach(c => {
    const accent = c.accent || "violet";
    certCards.push(`
      <article class="cert-card spotlight accent-${esc(accent)}">
        <div class="cert-top">
          <div class="cert-icon" aria-hidden="true">${ICONS.badge}</div>
          <div>
            <span class="cert-kicker">Verified Certificate${c.date ? " · " + esc(c.date) : ""}</span>
            <h4 class="cert-title">${esc(c.title)}</h4>
            <p class="cert-org">${esc(c.issuer)}</p>
          </div>
        </div>
        ${(c.skills && c.skills.length) ? `<div class="pills">${c.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>` : ""}
        <div class="cert-actions">
          ${c.url ? `<a class="cert-btn" href="${esc(c.url)}" target="_blank" rel="noopener">Verify credential ↗</a>` : ""}
          ${c.credentialId ? `<span class="cert-id">ID: ${esc(c.credentialId)}</span>` : ""}
        </div>
      </article>`);
  });

  exps.forEach(x => {
    certCards.push(`
      <article class="cert-card spotlight accent-cyan">
        <div class="cert-top">
          <div class="cert-icon" aria-hidden="true">${ICONS.briefcase}</div>
          <div>
            <span class="cert-kicker">Industry Experience · ${esc(x.duration)}</span>
            <h4 class="cert-title">${esc(x.role)}</h4>
            <p class="cert-org">${esc(x.org)}</p>
          </div>
        </div>
        <p class="cert-desc">${esc(x.summary)}</p>
        <div class="pills">${x.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="cert-actions">
          ${x.projectId ? `<button type="button" class="cert-btn" data-jump-proj="${esc(x.projectId)}">Related project →</button>` : ""}
        </div>
      </article>`);
  });

  if (DATA.linkedin) {
    certCards.push(`
      <article class="cert-card spotlight accent-linkedin">
        <div class="cert-top">
          <div class="cert-icon" aria-hidden="true">${ICONS.linkedin}</div>
          <div>
            <span class="cert-kicker">Live Credentials Hub</span>
            <h4 class="cert-title">Licenses &amp; Certifications</h4>
            <p class="cert-org">LinkedIn · Dhanusha Baskaran</p>
          </div>
        </div>
        <p class="cert-desc">Explore my up-to-date list of completed courses, verified licenses, certifications, and technical badges directly on LinkedIn.</p>
        <div class="cert-actions">
          <a class="cert-btn solid" href="${esc(DATA.linkedin)}" target="_blank" rel="noopener">View on LinkedIn ↗</a>
        </div>
      </article>`);
  }

  const certGrid = $("cert-grid");
  certGrid.innerHTML = certCards.join("");
  certGrid.querySelectorAll("[data-jump-proj]").forEach(btn => {
    btn.onclick = () => jumpToProject(btn.dataset.jumpProj);
  });
  bindCardSpotlight(certGrid);
}
renderAchievements("all");

const achFilters = $("ach-filters");
const achTabButtons = [...achFilters.querySelectorAll('[role="tab"]')];
function setAchTab(targetBtn) {
  achTabButtons.forEach(b => {
    const active = b === targetBtn;
    b.classList.toggle("on", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderAchievements(targetBtn.dataset.af);
}
achFilters.addEventListener("click", e => {
  const b = e.target.closest('[role="tab"]');
  if (b) setAchTab(b);
});

/* ---- Keyboard Arrow Navigation for All Tablists ---- */
[[projFilters, projTabButtons, setProjTab], [achFilters, achTabButtons, setAchTab]].forEach(([bar, btns, setter]) => {
  bar.addEventListener("keydown", e => {
    const idx = btns.indexOf(document.activeElement);
    if (idx === -1) return;
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % btns.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + btns.length) % btns.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = btns.length - 1;
    if (next >= 0) {
      e.preventDefault();
      btns[next].focus();
      setter(btns[next]);
    }
  });
});

/* ---- Contact Form & Click-to-Copy Email ---- */
$("copy-email").onclick = async () => {
  const tag = $("copy-tag");
  try {
    await navigator.clipboard.writeText(DATA.email);
    tag.textContent = "Copied!";
  } catch (_) {
    tag.textContent = "Ready";
  }
  setTimeout(() => { tag.textContent = "Copy"; }, 1800);
};

$("contact-form").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  location.href = `mailto:${DATA.email}?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg") + "\n\nReply to: " + f.get("email"))}`;
};

/* ---- Typewriter ---- */
(() => {
  const el = $("typed");
  let r = 0, c = 0, del = false;
  if (reduceMotion) { el.textContent = DATA.roles[0]; return; }
  (function tick() {
    const w = DATA.roles[r];
    c += del ? -1 : 1;
    el.textContent = w.slice(0, c);
    let d = del ? 34 : 72;
    if (!del && c === w.length) { del = true; d = 1500; }
    else if (del && c === 0) { del = false; r = (r + 1) % DATA.roles.length; d = 320; }
    setTimeout(tick, d);
  })();
})();

/* ---- Theme Switch, Mobile Menu, Progress Bar, Glow ---- */
const root = document.documentElement;
const themeBtn = $("theme");
function syncThemeIcon() {
  themeBtn.innerHTML = root.dataset.theme === "light" ? ICONS.moon : ICONS.sun;
}
try {
  const t = localStorage.getItem("theme");
  if (t) root.dataset.theme = t;
} catch (e) {}
syncThemeIcon();
themeBtn.onclick = () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  syncThemeIcon();
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
};

const menuBtn = $("menu-btn");
const siteNav = $("site-nav");
menuBtn.onclick = () => {
  const open = siteNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
};
siteNav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

addEventListener("scroll", () => {
  const max = Math.max(1, document.body.scrollHeight - innerHeight);
  $("progress").style.width = (scrollY / max * 100) + "%";
}, { passive: true });
addEventListener("pointermove", e => {
  $("glow").style.left = e.clientX + "px";
  $("glow").style.top = e.clientY + "px";
}, { passive: true });

/* ---- Stat Counters ---- */
document.querySelectorAll("[data-n]").forEach(el => {
  const o = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    o.disconnect();
    const end = +el.dataset.n, dec = +el.dataset.dec, t0 = performance.now();
    if (reduceMotion) { el.textContent = end.toFixed(dec); return; }
    (function step(t) {
      const p = Math.min((t - t0) / 1100, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: .5 });
  o.observe(el);
});

/* ---- Scroll Reveal & Active Nav Spy ---- */
bindCardSpotlight(document);

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealEls = document.querySelectorAll(".block, .stats-wrap");
  const ro = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); ro.unobserve(en.target); }
  }), { threshold: 0.04, rootMargin: "0px 0px -24px 0px" });
  revealEls.forEach(el => { el.classList.add("reveal"); ro.observe(el); });
}

const navLinks = [...document.querySelectorAll(".nav nav a")];
if ("IntersectionObserver" in window && navLinks.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const id = "#" + en.target.id;
      navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
    });
  }, { rootMargin: "-40% 0px -50% 0px" });
  navLinks.forEach(a => {
    const sec = document.querySelector(a.getAttribute("href"));
    if (sec) spy.observe(sec);
  });
}

/* ---- Dynamic Background: Soft Neural Constellation ---- */
(() => {
  const cv = $("bg"), ctx = cv.getContext("2d"), mouse = { x: -999, y: -999 };
  let W, H, pts = [];
  const col = n => getComputedStyle(root).getPropertyValue(n).trim();
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(90, Math.floor(W * H / 16500));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - .5) * .28,
      vy: (Math.random() - .5) * .28
    }));
  }
  addEventListener("resize", size);
  addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const a = col("--violet"), b = col("--cyan");
    for (const p of pts) {
      if (!reduceMotion) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 170 && !reduceMotion) {
        p.x += (mouse.x - p.x) * .003;
        p.y += (mouse.y - p.y) * .003;
      }
      ctx.globalAlpha = .65;
      ctx.fillStyle = dm < 170 ? b : a;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, 7);
      ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 125) {
          ctx.globalAlpha = (1 - d / 125) * .24;
          ctx.strokeStyle = a;
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.stroke();
        }
      }
    }
    for (const p of pts) {
      const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (d < 170) {
        ctx.globalAlpha = (1 - d / 170) * .48;
        ctx.strokeStyle = b;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  size();
  draw();
})();
