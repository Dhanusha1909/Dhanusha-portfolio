/* Dhanusha: AI assistant. Runs fully in the browser with a small retrieval engine (TF-IDF + cosine)
   over DATA, so it needs no API key. Optional: set DATA.assistantApi to a backend URL for LLM answers. */
const STOP = new Set("a an the is are was were be to of in on for and or with about me my your you i do does did what which who how can tell any it this that at as by from".split(" "));
const tok = s => s.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ").split(/\s+/).map(w => w.replace(/\.$/, "").replace(/(ing|es|s)$/, m => w.length > 4 ? "" : m)).filter(w => w && !STOP.has(w));

function buildChunks() {
  const c = [];
  DATA.faq.forEach(f => c.push({ keys: f.k, text: f.a }));
  DATA.projects.forEach(p => {
    const links = p.links.map(l => `${l[0]}: ${l[1]}`).join("  ");
    c.push({ keys: `${p.name} ${p.tag} ${p.type === "ai" ? "ai machine learning nlp" : p.type} ${p.stack.join(" ")} project`,
      text: `${p.name} (${p.tag}). ${p.desc} Built with ${p.stack.join(", ")}.${links ? " " + links : ""}` });
  });
  c.push({ keys: "projects work built portfolio list all", text: "I've built " + DATA.projects.map(p => p.name).join(", ") + ". Ask me about any of them, or filter them in the Projects section." });
  (DATA.achievements || []).forEach(a => {
    c.push({ keys: `${a.title} ${a.rank} ${a.issuer} ${a.category}`,
      text: `${a.rank} — ${a.title} (${a.issuer}). ${a.summary}` });
  });
  (DATA.experience || []).forEach(x => {
    c.push({ keys: `${x.role} ${x.org} internship experience trainee`,
      text: `${x.role} at ${x.org} (${x.duration}). ${x.summary} Stack: ${x.stack.join(", ")}.` });
  });
  (DATA.certificates || []).forEach(cert => {
    c.push({ keys: `${cert.title} ${cert.issuer} ${(cert.skills || []).join(" ")}`,
      text: `Certificate: ${cert.title} issued by ${cert.issuer}${cert.date ? " (" + cert.date + ")" : ""}.${cert.url ? " Verify: " + cert.url : ""}` });
  });
  Object.entries(DATA.skills).forEach(([g, s]) => c.push({ keys: `${g} ${s.join(" ")}`, text: `${g}: ${s.join(", ")}.` }));
  c.push({ keys: "skills tech stack technologies languages know use", text: "My core stack is " + Object.values(DATA.skills).flat().join(", ") + "." });
  c.push({ keys: "about yourself background story", text: DATA.about });
  c.push({ keys: "github code repository repo source", text: `My code is on GitHub: ${DATA.github}` });
  if (DATA.linkedin) c.push({ keys: "linkedin profile certificates certifications network", text: `My LinkedIn profile (including live certificates): ${DATA.linkedin}` });
  return c.map(x => ({ ...x, t: tok(x.keys + " " + x.text) }));
}

const CHUNKS = buildChunks();
const IDF = (() => {
  const df = {}; CHUNKS.forEach(c => new Set(c.t).forEach(w => df[w] = (df[w] || 0) + 1));
  const o = {}; for (const w in df) o[w] = Math.log(1 + CHUNKS.length / df[w]); return o;
})();
const vec = t => { const v = {}; t.forEach(w => v[w] = (v[w] || 0) + (IDF[w] || 1)); return v; };
const norm = v => Math.sqrt(Object.values(v).reduce((s, x) => s + x * x, 0)) || 1;
CHUNKS.forEach(c => { c.v = vec(c.t); c.n = norm(c.v); });

function answer(q) {
  const qt = tok(q); if (!qt.length) return "Could you rephrase that? I can talk about my projects, skills, education or how to contact me.";
  const qv = vec(qt), qn = norm(qv);
  const scored = CHUNKS.map(c => { let d = 0; for (const w in qv) if (c.v[w]) d += qv[w] * c.v[w]; return { c, s: d / (qn * c.n) }; }).sort((a, b) => b.s - a.s);
  if (scored[0].s < 0.12) return "I don't have that on my portfolio yet. You can ask about my projects (RootCauseAI, TruthRAG), skills or education, or send me a message using the contact form.";
  return scored[0].c.text;
}

async function reply(q) {
  if (DATA.assistantApi) {
    try {
      const r = await fetch(DATA.assistantApi, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q, context: CHUNKS.slice(0, 40).map(c => c.text) }) });
      if (r.ok) { const j = await r.json(); if (j.answer) return j.answer; }
    } catch (e) { /* fall back to local answer */ }
  }
  return answer(q);
}

if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  const panel = $("ai-panel"), log = $("ai-log"), form = $("ai-form"), input = $("ai-input"), fab = $("ai-fab");
  const add = (txt, who) => {
    const d = document.createElement("div"); d.className = "msg " + who;
    d.innerHTML = txt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  };
  const ask = async q => {
    add(q, "me");
    const t = add("Typing…", "bot typing");
    const a = await reply(q);
    setTimeout(() => { t.remove(); add(a, "bot"); }, 350);
  };
  const toggle = open => { panel.hidden = !open; fab.setAttribute("aria-expanded", open); if (open) input.focus(); };
  fab.onclick = () => toggle(panel.hidden);
  $("ai-close").onclick = () => toggle(false);
  form.onsubmit = e => { e.preventDefault(); const q = input.value.trim(); if (q) { input.value = ""; ask(q); } };
  add("Hi, I'm Dhanusha's AI assistant. Ask me about her projects, skills or how to get in touch.", "bot");
  ["Tell me about RootCauseAI", "What are your achievements?", "What are your skills?", "Are you open to work?"].forEach(q => {
    const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = q; b.onclick = () => ask(q); $("ai-chips").appendChild(b);
  });
  window.openAssistant = () => toggle(true);
}
if (typeof module !== "undefined") module.exports = { answer };
