/* Demo behaviour for each pattern. Each function wires up its own demo.
   MI.T(ms) scales timers (slow-mo), MI.off() is true when motion is off. */
if (typeof window !== "undefined") window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };

const DEMOS = {
press() {},
lift() {},

row() {
  const t = document.querySelector("#d-rows"), m = document.querySelector("#d-rowmsg");
  const pick = r => {
    t.querySelectorAll(".mi-row").forEach(x => x.setAttribute("aria-selected", x === r));
    m.textContent = `Selected ${r.cells[0].textContent} · ${r.cells[1].textContent} for ${r.cells[2].textContent}`;
  };
  t.addEventListener("click", e => {
    const r = e.target.closest(".mi-row"); if (!r) return;
    if (String(window.getSelection()).length) return;
    pick(r);
  });
  t.addEventListener("keydown", e => {
    const r = e.target.closest(".mi-row"); if (!r) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(r); }
  });
},

opt() {
  const box = document.querySelector("#d-opts"), m = document.querySelector("#d-optmsg");
  const opts = [...box.querySelectorAll(".mi-opt")], usable = opts.filter(o => o.getAttribute("aria-disabled") !== "true");
  let act = null;
  const light = o => { opts.forEach(x => x.classList.toggle("is-active", x === o)); act = o; if (o) { box.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); } };
  const count = () => { const n = usable.filter(o => o.getAttribute("aria-selected") === "true").reduce((a, o) => a + +o.dataset.n, 0); m.textContent = n ? `Showing ${n} loans` : "No grade picked, showing all 57 loans"; };
  const toggle = o => { if (!o || o.getAttribute("aria-disabled") === "true") return; o.setAttribute("aria-selected", o.getAttribute("aria-selected") !== "true"); count(); };
  box.addEventListener("mousemove", e => { const o = e.target.closest(".mi-opt"); if (o && o !== act && usable.includes(o)) light(o); });
  box.addEventListener("mouseleave", () => { if (document.activeElement !== box) light(null); });
  box.addEventListener("click", e => { const o = e.target.closest(".mi-opt"); if (o) { box.focus(); toggle(o); } });
  box.addEventListener("keydown", e => {
    const i = usable.indexOf(act);
    if (e.key === "ArrowDown") { e.preventDefault(); light(usable[Math.min(usable.length - 1, i + 1)]); }
    else if (e.key === "ArrowUp") { e.preventDefault(); light(usable[Math.max(0, i - 1)]); }
    else if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(act); }
  });
  box.addEventListener("focus", () => { if (!act) light(usable[0]); });
  box.addEventListener("blur", () => light(null));
},

load() {
  const $ = s => document.querySelector(s);
  const L = $("#d-load"), M = $("#d-loadmsg");
  L.addEventListener("click", () => {
    if (L.dataset.state === "loading") return;
    if (L.dataset.state === "success") { L.dataset.state = "idle"; L.textContent = "Disburse Rp 50.000.000"; M.textContent = ""; return; }
    L.dataset.state = "loading"; L.innerHTML = '<span class="mi-spin"></span>Processing'; M.textContent = ""; M.style.color = "";
    setTimeout(() => {
      if ($("#d-fail").checked) { L.dataset.state = "idle"; L.textContent = "Try again"; M.style.color = "var(--err)"; M.textContent = "Transfer failed. Your money has not moved."; }
      else { L.dataset.state = "success"; L.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Disbursed'; M.textContent = "Tap again to reset the demo."; }
    }, MI.T(1500));
  });
},

copy() {
  const B = document.querySelector("#d-copy"), tip = B.nextElementSibling; let t;
  B.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("8808081234567890"); tip.textContent = "Copied"; } catch (_) { tip.textContent = "Copied (demo)"; }
    B.classList.add("is-done"); tip.classList.add("is-on"); clearTimeout(t);
    t = setTimeout(() => { B.classList.remove("is-done"); tip.classList.remove("is-on"); }, MI.T(1500));
  });
},

switch() {
  const S = document.querySelector("#d-sw");
  S.addEventListener("click", () => {
    const on = S.getAttribute("aria-checked") !== "true";
    S.setAttribute("aria-checked", on);
    document.querySelector("#d-swl").textContent = on ? "Auto-invest on" : "Auto-invest off";
  });
},

check() {},

seg() {
  const seg = document.querySelector("#d-seg"), ind = seg.querySelector(".mi-seg-ind");
  const RET = { "1M": "1.04%", "3M": "3.18%", "6M": "6.41%", "1Y": "13.2%" };
  const pos = () => { const b = seg.querySelector("[aria-pressed=true]"); ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  seg.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); pos();
    document.querySelector("#d-segout").textContent = `Return over ${b.textContent}: ${RET[b.textContent]}`;
  });
  const ro = new ResizeObserver(pos); ro.observe(seg);
},

toast() {
  const toast = document.querySelector("#d-toast"); let t;
  const close = () => toast.classList.remove("is-open");
  const arm = () => { clearTimeout(t); t = setTimeout(close, MI.T(4000)); };
  document.querySelector("#d-toastb").addEventListener("click", () => { toast.classList.add("is-open"); arm(); });
  toast.addEventListener("mouseenter", () => clearTimeout(t));
  toast.addEventListener("mouseleave", arm);
  document.querySelector("#d-undo").addEventListener("click", close);
},

sheet() {
  const sh = document.querySelector("#d-sheet"), sc = document.querySelector("#d-scrim");
  const set = on => { sh.classList.toggle("is-open", on); sc.classList.toggle("is-open", on); };
  document.querySelector("#d-sheetb").addEventListener("click", () => set(true));
  sc.addEventListener("click", () => set(false));
  sh.addEventListener("click", e => { const b = e.target.closest("[data-bank]"); if (b) { document.querySelector("#d-bank").textContent = b.dataset.bank; set(false); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
},

menu() {
  const mb = document.querySelector("#d-menub"), mn = document.querySelector("#d-menu");
  const set = on => { mn.classList.toggle("is-open", on); mb.setAttribute("aria-expanded", on); };
  mb.addEventListener("click", e => { e.stopPropagation(); set(!mn.classList.contains("is-open")); });
  mn.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { document.querySelector("#d-sort").textContent = b.textContent; set(false); } });
  document.addEventListener("click", e => { if (!e.target.closest(".mi-menuwrap")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
},

acc() {
  const h = document.querySelector("#d-acc");
  h.addEventListener("click", () => h.setAttribute("aria-expanded", h.getAttribute("aria-expanded") !== "true"));
},

modal() {
  const md = document.querySelector("#d-mod");
  document.querySelector("#d-modb").addEventListener("click", () => { md.classList.add("is-open"); md.querySelector("[data-close]").focus(); });
  md.addEventListener("click", e => { if (e.target === md || e.target.closest("[data-close]")) md.classList.remove("is-open"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") md.classList.remove("is-open"); });
},

valid() {
  const nik = document.querySelector("#d-nik"), m = document.querySelector("#d-nikmsg");
  const bad = text => { nik.setAttribute("aria-invalid", "true"); m.style.color = "var(--err)"; m.textContent = text; };
  const check = submit => {
    const v = nik.value.replace(/\D/g, "");
    if (!nik.value) { if (!submit) return; bad("Enter your NIK"); }
    else if (v.length !== 16) bad(`NIK has 16 digits. You entered ${v.length}.`);
    else { nik.setAttribute("aria-invalid", "false"); m.style.color = "var(--ok)"; m.textContent = "Looks right"; }
    if (submit && nik.getAttribute("aria-invalid") === "true") { nik.classList.remove("mi-shake"); void nik.offsetWidth; nik.classList.add("mi-shake"); }
  };
  nik.addEventListener("blur", () => check(false));
  document.querySelector("#d-nikb").addEventListener("click", () => check(true));
  nik.addEventListener("input", () => { nik.removeAttribute("aria-invalid"); m.textContent = ""; });
},

float() {},

skel() {
  const box = document.querySelector("#d-skel");
  const ROWS = [["Rina Hartono", "Repaid Rp 2.150.000", "On time"], ["CV Maju Jaya", "Funded Rp 25.000.000", "Active"], ["Budi Santoso", "Repaid Rp 980.000", "On time"]];
  const run = () => {
    box.setAttribute("aria-busy", "true");
    box.innerHTML = ROWS.map(() => '<div class="lr"><i class="av"></i><div class="t"><i class="mi-skel" style="width:70%"></i><i class="mi-skel" style="width:45%"></i></div><i class="mi-skel" style="width:52px"></i></div>').join("");
    setTimeout(() => {
      box.setAttribute("aria-busy", "false");
      box.innerHTML = ROWS.map(r => `<div class="lr mi-fade-in"><i class="av"></i><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><span class="k">${r[2]}</span></div>`).join("");
    }, MI.T(1600));
  };
  run(); document.querySelector("#d-skelb").addEventListener("click", run);
},

prog() {
  const bar = document.querySelector("#d-bar"), pct = document.querySelector("#d-pct"); let t;
  document.querySelector("#d-progb").addEventListener("click", e => {
    clearInterval(t); let v = 0; const btn = e.currentTarget; bar.classList.remove("is-done"); btn.textContent = "Uploading";
    const set = n => { bar.firstElementChild.style.width = n + "%"; bar.setAttribute("aria-valuenow", n); pct.textContent = n + "%"; };
    set(0);
    t = setInterval(() => {
      v = Math.min(100, v + Math.round(8 + Math.random() * 18)); set(v);
      if (v >= 100) { clearInterval(t); bar.classList.add("is-done"); pct.textContent = "Uploaded"; btn.textContent = "Upload again"; }
    }, MI.T(380));
  });
},

count() {
  const fmt = n => "Rp " + Math.round(n).toLocaleString("id-ID");
  let bal = 125400000, shown = bal, raf;
  document.querySelector("#d-balb").addEventListener("click", () => {
    const add = 2350000, from = shown, to = (bal += add), el = document.querySelector("#d-bal"), d = document.querySelector("#d-delta");
    d.textContent = "+" + fmt(add); d.classList.remove("is-on"); void d.offsetWidth; d.classList.add("is-on");
    cancelAnimationFrame(raf);
    const dur = MI.off() ? 1 : 600 * MI.k(), t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - (1 - p) ** 3; shown = from + (to - from) * e; el.textContent = fmt(p < 1 ? shown : to); if (p < 1) raf = requestAnimationFrame(step); else shown = to; };
    raf = requestAnimationFrame(step);
  });
},

like() {
  const b = document.querySelector("#d-like"); let n = 38;
  b.addEventListener("click", () => {
    const on = !b.classList.contains("is-on"); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
    n += on ? 1 : -1; document.querySelector("#d-likec").textContent = n + " lenders watching";
  });
},

badge() {
  const bd = document.querySelector("#d-badge"); let n = 2;
  document.querySelector("#d-badgeb").addEventListener("click", () => {
    n++; bd.textContent = n > 99 ? "99+" : n; bd.classList.remove("is-bump"); void bd.offsetWidth; bd.classList.add("is-bump");
  });
}
};

if (typeof module !== "undefined") module.exports = { DEMOS };
