/* Gallery page: renders every pattern from patterns.js and wires the controls. */
{
const REPO = "https://github.com/erlandsalim/micro-interactions-library/tree/main/interactions/";
const $ = s => document.querySelector(s);
const root = document.documentElement;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let K = 1;
const off = () => root.classList.contains("nomo");
window.MI = { T: ms => ms * K, off, k: () => K };

$("#pcss").textContent = PATTERNS.map(p => p.css).join("\n");
$("#tokpre").textContent = TOKENS_CSS;
$("#rules").innerHTML = RULES.map(r => `<li><b>${esc(r[0])}</b><span>${esc(r[1])}</span></li>`).join("");

/* timing scale and easing lanes */
const TOK = [["instant", 100, "press, hover color"], ["fast", 150, "hover, menus, labels"], ["base", 220, "toggles, tabs, exits"], ["slow", 300, "toasts, sheets, dialogs"], ["slower", 450, "large panels"]];
const EASE = [["ease-out", ".2,.8,.2,1", "things entering"], ["ease-in", ".4,0,1,1", "things leaving"], ["ease-move", ".4,0,.2,1", "moving on screen"], ["linear", "0,0,1,1", "spinners only"]];
let cur = 2;
$("#toks").innerHTML = TOK.map((t, i) => `<button class="chip" aria-pressed="${i === cur}" data-i="${i}">${t[0]} ${t[1]}ms</button>`).join("");
$("#lanes").innerHTML = EASE.map(e => {
  const c = e[1].split(",").map(Number);
  return `<div class="lane"><span class="n">${e[0]}<small>${e[2]}</small></span><svg viewBox="-2 -2 52 36" aria-hidden="true"><path d="M0 32 C${c[0] * 48} ${32 - c[1] * 32} ${c[2] * 48} ${32 - c[3] * 32} 48 0"/></svg><div class="trk"><i class="dot" data-e="cubic-bezier(${e[1]})"></i></div></div>`;
}).join("");

const svg = $("#ruler");
const drawRuler = () => {
  const W = svg.clientWidth, H = svg.clientHeight, x = v => v / 500 * W, base = H - 26, sm = W < 520;
  let s = `<rect x="0" y="${base - 40}" width="${x(100)}" height="40" fill="var(--track)" opacity=".35"/>`;
  s += `<text x="4" y="${base - 46}" font-size="13" fill="var(--muted)">${sm ? "too fast" : "under 100ms: barely noticed"}</text>`;
  s += `<line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="var(--ink)"/>`;
  for (let v = 0; v <= 500; v += 50) {
    const big = v % 100 === 0;
    s += `<line x1="${x(v)}" y1="${base}" x2="${x(v)}" y2="${base + (big ? 8 : 4)}" stroke="var(--ink)"/>`;
    if (big && (!sm || v % 200 === 0 || v === 500)) s += `<text x="${x(v)}" y="${base + 22}" font-size="13" fill="var(--muted)" text-anchor="${v === 0 ? "start" : v === 500 ? "end" : "middle"}">${v}${v === 500 ? "ms" : ""}</text>`;
  }
  TOK.forEach((t, i) => {
    const on = i === cur, X = x(t[1]), ly = i % 2 ? base - 58 : base - 80;
    s += `<line x1="${X}" y1="${on ? ly + 6 : base - 30}" x2="${X}" y2="${base}" stroke="${on ? "var(--accent)" : "var(--ink)"}" stroke-width="${on ? 2.5 : 1}"/>`;
    if (on) s += `<circle cx="${X}" cy="${base}" r="5" fill="var(--accent)"/><text x="${X}" y="${ly}" font-size="13" font-weight="500" fill="var(--ink)" text-anchor="middle">${t[0]}</text>`;
  });
  if (!sm) s += `<text x="${W}" y="${base - 46}" font-size="13" fill="var(--muted)" text-anchor="end">past 500ms feels slow</text>`;
  svg.innerHTML = s;
};
const rulerObs = new ResizeObserver(drawRuler); rulerObs.observe(svg);

const play = () => {
  const d = TOK[cur][1] * K * (off() ? 0.001 : 1);
  document.querySelectorAll(".dot").forEach(el => {
    el.style.transition = "none"; el.style.transform = "none"; void el.offsetWidth;
    el.style.transition = `transform ${d}ms ${el.dataset.e}`;
    el.style.transform = `translateX(${el.parentElement.clientWidth - 14}px)`;
  });
};
const setTok = i => {
  cur = i;
  document.querySelectorAll("#toks .chip").forEach((c, j) => c.setAttribute("aria-pressed", j === i));
  $("#ro").textContent = TOK[i][1] + "ms";
  $("#rol").textContent = "--dur-" + TOK[i][0] + " · " + TOK[i][2];
  drawRuler(); play();
};
$("#toks").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) setTok(+b.dataset.i); });
$("#play").addEventListener("click", play);

/* pattern cards */
const cats = ["All", ...new Set(PATTERNS.map(p => p.cat))];
$("#cats").innerHTML = cats.map((c, i) => `<button class="chip" aria-pressed="${i === 0}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
const li = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
$("#grid").innerHTML = PATTERNS.map(p => `<article class="card" id="${p.id}" data-c="${esc(p.cat)}">
<div class="ch"><h3><a href="#${p.id}">${esc(p.name)}</a></h3><span>${esc(p.cat)}</span></div>
<div class="stage">${p.demo}</div>
<div class="cb"><p class="use">${esc(p.use)}</p>
<div class="acts"><button class="cp" data-spec="${p.id}">Copy spec</button><button class="cp" data-css="${p.id}">Copy CSS</button><a class="cp" href="interactions/${p.id}/">Open on its own</a><a class="cp" href="${REPO}${p.id}">Source</a></div>
<button class="mi-acc-h more" aria-expanded="false" aria-controls="sp-${p.id}">Spec and CSS<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
<div class="mi-acc-b" id="sp-${p.id}"><div><div class="spec"><p class="avoid">Avoid: ${esc(p.avoid)}</p>
<dl><dt>Trigger</dt><dd>${esc(p.trigger)}</dd><dt>Rules</dt><dd>${li(p.rules)}</dd><dt>Feedback</dt><dd>${esc(p.feedback)}</dd><dt>Edge cases</dt><dd>${li(p.edge)}</dd><dt>Timing</dt><dd><code>${esc(p.timing)}</code></dd><dt>Reduced motion</dt><dd>${esc(p.a11y)}</dd></dl>
<pre>${esc(p.css)}</pre></div></div></div></div></article>`).join("");

const count = () => { $("#cnt").textContent = `Showing ${document.querySelectorAll(".card:not([hidden])").length} of ${PATTERNS.length}`; };
count();
$("#cats").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  document.querySelectorAll("#cats .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
  document.querySelectorAll(".card").forEach(c => {
    c.hidden = !(b.dataset.c === "All" || c.dataset.c === b.dataset.c);
    c.classList.remove("mi-fade-in"); if (!c.hidden) { void c.offsetWidth; c.classList.add("mi-fade-in"); }
  });
  count();
});

const copy = async (btn, text) => {
  const old = btn.textContent;
  try { await navigator.clipboard.writeText(text); btn.textContent = "Copied"; } catch (_) { btn.textContent = "Copy blocked, open CSS and select"; }
  setTimeout(() => { btn.textContent = old; }, 1500);
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-spec],[data-css]"); if (!b) return;
  const p = PATTERNS.find(q => q.id === (b.dataset.spec || b.dataset.css));
  copy(b, b.dataset.spec ? specMd(p) : p.css);
});
$("#cptok").addEventListener("click", e => copy(e.currentTarget, TOKENS_CSS));

/* motion and slow-mo switches */
const mo = $("#motion"), sl = $("#slow");
const setMotion = on => { mo.setAttribute("aria-checked", on); root.classList.toggle("nomo", !on); };
if (matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion(false);
mo.addEventListener("click", () => setMotion(mo.getAttribute("aria-checked") !== "true"));
sl.addEventListener("click", () => {
  const on = sl.getAttribute("aria-checked") !== "true";
  sl.setAttribute("aria-checked", on); K = on ? 3 : 1; root.style.setProperty("--mi-s", K);
});

/* collapsibles: spec panels and the timing scale */
const setOpen = (btn, on) => {
  btn.setAttribute("aria-expanded", on);
  const panel = document.getElementById(btn.getAttribute("aria-controls"));
  panel.inert = !on; panel.classList.toggle("is-open", on);
};
document.querySelectorAll(".more,#speedtog").forEach(b => setOpen(b, false));
document.addEventListener("click", e => {
  const b = e.target.closest(".more,#speedtog"); if (!b) return;
  const on = b.getAttribute("aria-expanded") !== "true";
  setOpen(b, on);
  if (b.id === "speedtog" && on) { drawRuler(); setTimeout(play, 250); }
});
const ex = $("#expall");
ex.addEventListener("click", () => {
  const on = ex.getAttribute("aria-pressed") !== "true";
  ex.setAttribute("aria-pressed", on); ex.textContent = on ? "Collapse all specs" : "Expand all specs";
  document.querySelectorAll(".more").forEach(b => setOpen(b, on));
});

Object.values(DEMOS).forEach(fn => fn());
}
