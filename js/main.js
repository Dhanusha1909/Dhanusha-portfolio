const $ = id => document.getElementById(id);
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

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
    <article class="card proj ${p.featured ? "featured" : ""}">
      <div class="cover" style="background:linear-gradient(135deg,hsl(${p.hue[0]} 70% 45%),hsl(${p.hue[1]} 75% 40%))">${esc(p.name)}</div>
      <div class="body"><small>${esc(p.tag)}</small><p style="margin-top:6px">${esc(p.desc)}</p>
        <div class="pills">${p.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="links">${p.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join("")}</div></div>
    </article>`).join("");
}
renderProjects("all");
$("filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; [...$("filters").children].forEach(x => x.classList.toggle("on", x === b)); renderProjects(b.dataset.f); };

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
