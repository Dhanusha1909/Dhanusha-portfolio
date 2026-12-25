const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* ---- Fill content from DATA ---- */
$("summary").textContent = DATA.summary;
$("about-text").textContent = DATA.about;
$("cv").href = DATA.cv;
$("year").textContent = new Date().getFullYear();
const photo = $("photo"); photo.src = DATA.photo;
photo.onerror = () => { photo.onerror = null; photo.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#2a2f55'/><text x='50' y='64' font-size='46' text-anchor='middle' fill='#8b7bff' font-family='sans-serif' font-weight='700'>D</text></svg>`); };

$("socials").innerHTML = [["GitHub", DATA.github], DATA.linkedin && ["LinkedIn", DATA.linkedin], ["Email", "mailto:" + DATA.email]].filter(Boolean)
  .map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");

$("stats").innerHTML = DATA.stats.map(s => `<div class="stat"><b data-n="${s.n}" data-dec="${s.dec}">0</b><span>${esc(s.l)}</span></div>`).join("");
$("services").innerHTML = DATA.services.map(s => `<div class="card"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join("");
$("skill-groups").innerHTML = Object.entries(DATA.skills).map(([g, l]) => `<div class="card"><h3>${g}</h3><div class="pills">${l.map(x => `<span>${esc(x)}</span>`).join("")}</div></div>`).join("");

function renderProjects(f) {
  $("project-grid").innerHTML = DATA.projects.filter(p => f === "all" || p.type === f).map(p => `
    <article class="card proj ${p.featured ? "featured" : ""}" data-project-id="${esc(p.id)}">
      <div class="cover" style="background:linear-gradient(135deg,hsl(${p.hue[0]} 70% 45%),hsl(${p.hue[1]} 75% 40%))">${esc(p.name)}</div>
      <div class="body"><small>${esc(p.tag)}</small><p style="margin-top:6px">${esc(p.desc)}</p>
        <div class="pills">${p.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="links">${p.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join("")}</div></div>
    </article>`).join("");
}
renderProjects("all");
$("filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; [...$("filters").children].forEach(x => x.classList.toggle("on", x === b)); renderProjects(b.dataset.f); };

/* ---- Achievements, Certificates & Interactive Plaque Modal ---- */
const ICONS = {
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>`,
  medal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  badge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`
};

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

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function bindSpotlight(container) {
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
  [...$("filters").children].forEach(x => x.classList.toggle("on", x.dataset.f === "all"));
  renderProjects("all");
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
    const text = `${item.rank} — ${item.title} (${item.issuer}). ${item.summary}`;
    try {
      await navigator.clipboard.writeText(text);
      e.currentTarget.textContent = "Copied!";
    } catch (_) {
      e.currentTarget.textContent = "Ready to share";
    }
    setTimeout(() => { if ($("modal-copy-btn")) $("modal-copy-btn").textContent = "Copy Summary"; }, 1800);
  };

  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}

$("modal-close").onclick = () => modal.close();
modal.addEventListener("click", e => {
  if (e.target === modal) modal.close();
});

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
  bindSpotlight(achGrid);

  const certCards = [];
  certs.forEach(c => {
    const accent = c.accent || "violet";
    certCards.push(`
      <article class="cert-card accent-${esc(accent)}">
        <div class="cert-top">
          <div class="cert-icon" aria-hidden="true">${ICONS.badge}</div>
          <div>
            <span class="cert-kicker">Verified Certificate${c.date ? " · " + esc(c.date) : ""}</span>
            <h4 class="cert-title">${esc(c.title)}</h4>
            <p class="cert-org">${esc(c.issuer)}</p>
          </div>
        </div>
        ${(c.skills && c.skills.length) ? `<div class="pills" style="margin-top:4px">${c.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>` : ""}
        <div class="cert-actions">
          ${c.url ? `<a class="cert-btn" href="${esc(c.url)}" target="_blank" rel="noopener">Verify credential ↗</a>` : ""}
          ${c.credentialId ? `<span class="cert-id">ID: ${esc(c.credentialId)}</span>` : ""}
        </div>
      </article>`);
  });

  exps.forEach(x => {
    certCards.push(`
      <article class="cert-card accent-cyan">
        <div class="cert-top">
          <div class="cert-icon" aria-hidden="true">${ICONS.briefcase}</div>
          <div>
            <span class="cert-kicker">Industry Experience · ${esc(x.duration)}</span>
            <h4 class="cert-title">${esc(x.role)}</h4>
            <p class="cert-org">${esc(x.org)}</p>
          </div>
        </div>
        <p class="cert-desc">${esc(x.summary)}</p>
        <div class="pills" style="margin-top:0">${x.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="cert-actions">
          ${x.projectId ? `<button type="button" class="cert-btn" data-jump-proj="${esc(x.projectId)}">Related project →</button>` : ""}
        </div>
      </article>`);
  });

  if (DATA.linkedin) {
    certCards.push(`
      <article class="cert-card accent-linkedin">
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

  $("cert-grid").innerHTML = certCards.join("");
  $("cert-grid").querySelectorAll("[data-jump-proj]").forEach(btn => {
    btn.onclick = () => jumpToProject(btn.dataset.jumpProj);
  });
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
achFilters.addEventListener("keydown", e => {
  const idx = achTabButtons.indexOf(document.activeElement);
  if (idx === -1) return;
  let next = -1;
  if (e.key === "ArrowRight") next = (idx + 1) % achTabButtons.length;
  else if (e.key === "ArrowLeft") next = (idx - 1 + achTabButtons.length) % achTabButtons.length;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = achTabButtons.length - 1;
  if (next >= 0) {
    e.preventDefault();
    achTabButtons[next].focus();
    setAchTab(achTabButtons[next]);
  }
});

/* ---- Scroll reveal & active nav spy ---- */
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealEls = document.querySelectorAll(".block, .stats");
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

$("contact-form").onsubmit = e => {
  e.preventDefault(); const f = new FormData(e.target);
  location.href = `mailto:${DATA.email}?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg") + "\n\nReply to: " + f.get("email"))}`;
};

/* ---- Typewriter ---- */
(() => {
  const el = $("typed"); let r = 0, c = 0, del = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = DATA.roles[0]; return; }
  (function tick() {
    const w = DATA.roles[r]; c += del ? -1 : 1; el.textContent = w.slice(0, c);
    let d = del ? 35 : 75;
    if (!del && c === w.length) { del = true; d = 1400; } else if (del && c === 0) { del = false; r = (r + 1) % DATA.roles.length; d = 350; }
    setTimeout(tick, d);
  })();
})();

/* ---- Theme, progress bar, cursor glow ---- */
const root = document.documentElement;
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
$("theme").onclick = () => { root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light"; try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {} };
addEventListener("scroll", () => { $("progress").style.width = (scrollY / (document.body.scrollHeight - innerHeight) * 100) + "%"; }, { passive: true });
addEventListener("pointermove", e => { $("glow").style.left = e.clientX + "px"; $("glow").style.top = e.clientY + "px"; }, { passive: true });

/* ---- Stat counters (run once when visible) ---- */
document.querySelectorAll("[data-n]").forEach(el => {
  const o = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; o.disconnect();
    const end = +el.dataset.n, dec = +el.dataset.dec, t0 = performance.now();
    (function step(t) { const p = Math.min((t - t0) / 1200, 1); el.textContent = (end * p).toFixed(dec); if (p < 1) requestAnimationFrame(step); })(t0);
  }), { threshold: .6 }); o.observe(el);
});

/* ---- Dynamic background: neural-network particles that react to the mouse ---- */
(() => {
  const cv = $("bg"), ctx = cv.getContext("2d"), mouse = { x: -999, y: -999 };
  let W, H, pts = [];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const col = n => getComputedStyle(root).getPropertyValue(n).trim();
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.floor(W * H / 14000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
  }
  addEventListener("resize", size); addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    const a = col("--violet"), b = col("--cyan");
    for (const p of pts) {
      if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 160 && !still) { p.x += (mouse.x - p.x) * .004; p.y += (mouse.y - p.y) * .004; }
      ctx.globalAlpha = .8; ctx.fillStyle = dm < 160 ? b : a; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
      if (d < 130) { ctx.globalAlpha = (1 - d / 130) * .35; ctx.strokeStyle = a; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
    }
    for (const p of pts) { const d = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (d < 160) { ctx.globalAlpha = (1 - d / 160) * .6; ctx.strokeStyle = b; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
    if (!still) requestAnimationFrame(draw);
  }
  size(); draw();
})();
