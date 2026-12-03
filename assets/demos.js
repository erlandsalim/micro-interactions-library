/* Demo behaviour for each pattern. Each function wires up its own demo.
   MI.T(ms) scales timers (slow-mo), MI.off() is true when motion is off. */
if (typeof window !== "undefined") window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };

const DEMOS = {
"button-press"() {},
"hover-lift"() {},

"table-row"() {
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

"filter-option"() {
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

"loading-button"() {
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

"copy-to-clipboard"() {
  const B = document.querySelector("#d-copy"), tip = B.nextElementSibling; let t;
  B.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("8808081234567890"); tip.textContent = "Copied"; } catch (_) { tip.textContent = "Copied (demo)"; }
    B.classList.add("is-done"); tip.classList.add("is-on"); clearTimeout(t);
    t = setTimeout(() => { B.classList.remove("is-done"); tip.classList.remove("is-on"); }, MI.T(1500));
  });
},

"toggle-switch"() {
  const S = document.querySelector("#d-sw");
  S.addEventListener("click", () => {
    const on = S.getAttribute("aria-checked") !== "true";
    S.setAttribute("aria-checked", on);
    document.querySelector("#d-swl").textContent = on ? "Auto-invest on" : "Auto-invest off";
  });
},

"checkbox"() {},

"segmented-control"() {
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

"bottom-sheet"() {
  const sh = document.querySelector("#d-sheet"), sc = document.querySelector("#d-scrim");
  const set = on => { sh.classList.toggle("is-open", on); sc.classList.toggle("is-open", on); };
  document.querySelector("#d-sheetb").addEventListener("click", () => set(true));
  sc.addEventListener("click", () => set(false));
  sh.addEventListener("click", e => { const b = e.target.closest("[data-bank]"); if (b) { document.querySelector("#d-bank").textContent = b.dataset.bank; set(false); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
},

"dropdown-menu"() {
  const mb = document.querySelector("#d-menub"), mn = document.querySelector("#d-menu");
  const set = on => { mn.classList.toggle("is-open", on); mb.setAttribute("aria-expanded", on); };
  mb.addEventListener("click", e => { e.stopPropagation(); set(!mn.classList.contains("is-open")); });
  mn.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { document.querySelector("#d-sort").textContent = b.textContent; set(false); } });
  document.addEventListener("click", e => { if (!e.target.closest(".mi-menuwrap")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
},

"accordion"() {
  const h = document.querySelector("#d-acc");
  h.addEventListener("click", () => h.setAttribute("aria-expanded", h.getAttribute("aria-expanded") !== "true"));
},

"confirmation-dialog"() {
  const md = document.querySelector("#d-mod");
  document.querySelector("#d-modb").addEventListener("click", () => { md.classList.add("is-open"); md.querySelector("[data-close]").focus(); });
  md.addEventListener("click", e => { if (e.target === md || e.target.closest("[data-close]")) md.classList.remove("is-open"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") md.classList.remove("is-open"); });
},

"inline-validation"() {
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

"floating-label"() {},

"skeleton-loader"() {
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

"progress-bar"() {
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

"number-count-up"() {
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

"save-to-watchlist"() {
  const b = document.querySelector("#d-like"); let n = 38;
  b.addEventListener("click", () => {
    const on = !b.classList.contains("is-on"); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
    n += on ? 1 : -1; document.querySelector("#d-likec").textContent = n + " lenders watching";
  });
},

"badge-bump"() {
  const bd = document.querySelector("#d-badge"); let n = 2;
  document.querySelector("#d-badgeb").addEventListener("click", () => {
    n++; bd.textContent = n > 99 ? "99+" : n; bd.classList.remove("is-bump"); void bd.offsetWidth; bd.classList.add("is-bump");
  });
},

"validate-on-pause"() {
  const f = document.querySelector("#d-acct"), m = document.querySelector("#d-acctm");
  let wait, req = 0, last = "";
  const set = (st, html) => { m.dataset.st = st; m.innerHTML = html; st === "err" ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid"); };
  const check = final => {
    clearTimeout(wait);
    const v = f.value.replace(/[\s-]/g, "");
    if (!v) return set("", "");
    if (/\D/.test(v)) return set("err", "Numbers only. Remove letters or symbols.");
    if (v.length > 10) return set("err", `BCA account numbers have 10 digits. You entered ${v.length}.`);
    if (v.length < 10) return final ? set("err", `BCA account numbers have 10 digits. You entered ${v.length}.`) : set("hint", `${10 - v.length} more digit${v.length === 9 ? "" : "s"}`);
    if (v === last && m.dataset.st) return;
    last = v; const id = ++req;
    set("busy", '<span class="mi-spin"></span>Checking account');
    setTimeout(() => {
      if (id !== req) return; // a newer keystroke happened; ignore this old answer
      v === "0000000000" ? set("err", "No BCA account with this number. Check and try again.") : set("ok", "Account holder: RINA HARTONO");
    }, MI.T(900));
  };
  f.addEventListener("input", () => { req++; last = ""; if (m.dataset.st !== "hint") set("", ""); clearTimeout(wait); wait = setTimeout(() => check(false), MI.T(700)); });
  f.addEventListener("paste", () => setTimeout(() => check(false), 0));
  f.addEventListener("blur", () => check(true));
},

"otp-input"() {
  const input = document.querySelector("#d-otpi"), box = document.querySelector("#d-otp"), msg = document.querySelector("#d-otpm"), resend = document.querySelector("#d-otpr");
  const cells = [...box.querySelectorAll("span")], HINT = "Demo code: 123456";
  let tries = 3, timer, started = false;
  const draw = () => {
    const v = input.value;
    cells.forEach((c, i) => {
      const had = c.textContent; c.textContent = v[i] || "";
      c.classList.toggle("is-cur", document.activeElement === input && i === Math.min(v.length, 5));
      if (v[i] && !had) { c.classList.remove("is-fill"); void c.offsetWidth; c.classList.add("is-fill"); }
    });
  };
  const say = (t, color) => { msg.style.color = color || ""; msg.innerHTML = t; };
  const countdown = () => {
    let s = 30; clearInterval(timer);
    const tick = () => {
      if (s <= 0) { clearInterval(timer); resend.disabled = false; resend.textContent = "Resend code"; }
      else { resend.disabled = true; resend.textContent = `Resend code in 0:${String(s).padStart(2, "0")}`; s--; }
    };
    tick(); timer = setInterval(tick, 1000);
  };
  input.addEventListener("focus", () => { if (!started) { started = true; countdown(); } const n = input.value.length; input.setSelectionRange(n, n); draw(); });
  input.addEventListener("blur", draw);
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 6);
    if (box.dataset.st === "err") { box.dataset.st = ""; say(HINT); }
    draw();
    if (input.value.length < 6) return;
    const v = input.value; box.dataset.st = "busy"; input.disabled = true; say('<span class="mi-spin"></span> Verifying');
    setTimeout(() => {
      if (v === "123456") {
        box.dataset.st = "ok"; say("Verified", "var(--ok)");
        setTimeout(() => { input.disabled = false; input.value = ""; box.dataset.st = ""; say(HINT); draw(); }, MI.T(2500));
        return;
      }
      tries--; box.dataset.st = "err"; box.classList.remove("mi-shake"); void box.offsetWidth; box.classList.add("mi-shake"); input.value = "";
      if (tries > 0) { input.disabled = false; say(`Wrong code. ${tries} ${tries > 1 ? "tries" : "try"} left.`, "var(--err)"); input.focus(); }
      else say("Too many wrong codes. Request a new one.", "var(--err)");
      draw();
    }, MI.T(800));
  });
  resend.addEventListener("click", () => { tries = 3; input.disabled = false; input.value = ""; box.dataset.st = ""; say("New code sent. " + HINT); draw(); countdown(); input.focus(); });
},

"amount-input"() {
  const f = document.querySelector("#d-amt"), m = document.querySelector("#d-amtm");
  const BAL = 125400000, DEF = "Min Rp 100.000 · Balance Rp 125.400.000", fmt = n => n.toLocaleString("id-ID");
  const check = final => {
    const n = +f.value.replace(/\D/g, "") || 0, over = n > BAL, low = final && n > 0 && n < 100000;
    over || low ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid");
    m.style.color = over || low ? "var(--err)" : "";
    m.textContent = over ? "More than your balance of Rp 125.400.000" : low ? "Minimum is Rp 100.000" : n ? `You will fund Rp ${fmt(n)}` + (n < 100000 ? " · min Rp 100.000" : "") : DEF;
  };
  f.addEventListener("input", () => {
    const s = f.value.replace(/,\d{0,2}$/, "");                        // drop ",00" decimals from pasted amounts
    const before = s.slice(0, f.selectionStart).replace(/\D/g, "").length; // digits left of the caret
    const d = s.replace(/\D/g, "").replace(/^0+/, "").slice(0, 13);
    f.value = d ? fmt(+d) : "";
    let p = 0, c = 0; while (p < f.value.length && c < before) { if (/\d/.test(f.value[p])) c++; p++; }
    f.setSelectionRange(p, p); check(false);
  });
  f.addEventListener("blur", () => check(true));
  document.querySelectorAll("[data-amt]").forEach(b => b.addEventListener("click", () => { f.value = fmt(b.dataset.amt === "max" ? BAL : +b.dataset.amt); check(false); }));
},

"pull-to-refresh"() {
  const frame = document.querySelector("#d-ptr"), list = document.querySelector("#d-ptrl"), ind = frame.querySelector(".mi-ptr-ind"), icon = ind.firstElementChild, status = document.querySelector("#d-ptrs");
  const row = r => `<div class="lr"><i class="av"></i><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><span class="k">${r[2]}</span></div>`;
  list.innerHTML = [["Rina Hartono", "Repaid Rp 2.150.000", "2m"], ["CV Maju Jaya", "Funded Rp 25.000.000", "1h"], ["Budi Santoso", "Repaid Rp 980.000", "3h"], ["Toko Sumber Rezeki", "Funded Rp 7.500.000", "5h"], ["Dewi Lestari", "Repaid Rp 1.200.000", "1d"]].map(row).join("");
  const NEW = [["PT Sinar Abadi", "Funded Rp 15.000.000", "now"], ["Agus Pratama", "Repaid Rp 640.000", "now"], ["Sari Wulandari", "Repaid Rp 3.400.000", "now"]];
  const THRESHOLD = 64, MAX = 96;
  let y0 = null, d = 0, busy = false, n = 0;
  const set = (dist, dragging) => {
    d = dist; frame.classList.toggle("is-drag", !!dragging);
    list.style.transform = dist ? `translateY(${dist}px)` : "";
    ind.style.transform = `translate(-50%,${dist - 44}px)`; ind.style.opacity = Math.min(1, dist / THRESHOLD);
    if (!busy) icon.style.transform = `rotate(${Math.min(1, dist / THRESHOLD) * 300}deg)`;
    ind.classList.toggle("is-ready", dist >= THRESHOLD);
  };
  const refresh = () => {
    if (busy) return; busy = true; frame.scrollTop = 0;
    ind.classList.add("is-busy"); set(THRESHOLD - 8); list.setAttribute("aria-busy", "true"); status.textContent = "Refreshing…";
    setTimeout(() => {
      list.insertAdjacentHTML("afterbegin", row(NEW[n++ % NEW.length])); list.firstElementChild.classList.add("mi-ptr-new");
      list.setAttribute("aria-busy", "false"); ind.classList.remove("is-busy"); busy = false; set(0);
      status.textContent = "Updated just now · 1 new";
    }, MI.T(1200));
  };
  const move = (y, e) => {
    if (y0 === null) return; const dy = y - y0;
    if (dy <= 0) { if (d) set(0, true); return; }
    if (e.cancelable) e.preventDefault();
    set(Math.min(MAX, dy * .5), true); // half speed = resistance
  };
  const end = () => { if (y0 === null) return; y0 = null; d >= THRESHOLD ? refresh() : set(0); };
  frame.addEventListener("touchstart", e => { if (!busy && frame.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
  frame.addEventListener("touchmove", e => move(e.touches[0].clientY, e), { passive: false });
  frame.addEventListener("touchend", end); frame.addEventListener("touchcancel", end);
  frame.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || busy || frame.scrollTop > 0) return; y0 = e.clientY; e.preventDefault(); });
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") move(e.clientY, e); });
  addEventListener("pointerup", e => { if (e.pointerType === "mouse") end(); });
  document.querySelector("#d-ptrb").addEventListener("click", refresh);
},

"drag-to-reorder"() {
  const list = document.querySelector("#d-ro"), status = document.querySelector("#d-ros");
  const GRIP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
  list.innerHTML = ["Verify KTP", "Check credit score", "Approve limit", "Send agreement"].map((t, i) => `<li data-n="${t}"><span class="k num">${i + 1}</span><span>${t}</span><button class="mi-grip" aria-label="Move ${t}. Use arrow keys.">${GRIP}</button></li>`).join("");
  const announce = it => { const a = [...list.children]; a.forEach((x, j) => x.firstElementChild.textContent = j + 1); status.textContent = `${it.dataset.n} moved to position ${a.indexOf(it) + 1} of ${a.length}`; };
  let drag = null;
  list.addEventListener("pointerdown", e => {
    const h = e.target.closest(".mi-grip"); if (!h || drag) return; e.preventDefault();
    const it = h.closest("li"), items = [...list.children], i = items.indexOf(it);
    drag = { it, items, i, to: i, y0: e.clientY, step: it.offsetHeight + 8 };
    h.setPointerCapture(e.pointerId); it.classList.add("is-lift");
  });
  list.addEventListener("pointermove", e => {
    if (!drag) return; const { it, items, i, step } = drag, dy = e.clientY - drag.y0;
    it.style.transform = `translateY(${dy}px) scale(1.02)`;
    const to = Math.max(0, Math.min(items.length - 1, i + Math.round(dy / step)));
    if (to === drag.to) return; drag.to = to;
    items.forEach((x, j) => { if (x !== it) x.style.transform = i < j && j <= to ? `translateY(${-step}px)` : to <= j && j < i ? `translateY(${step}px)` : ""; });
  });
  const drop = () => {
    if (!drag) return; const { it, items, i, to, step } = drag; drag = null;
    it.classList.add("is-settle"); it.style.transform = `translateY(${(to - i) * step}px)`;
    setTimeout(() => {
      list.classList.add("no-tr"); items.forEach(x => x.style.transform = ""); it.classList.remove("is-lift", "is-settle");
      if (to !== i) list.insertBefore(it, to > i ? items[to].nextSibling : items[to]);
      void list.offsetWidth; list.classList.remove("no-tr");
      if (to !== i) announce(it);
    }, MI.T(220));
  };
  list.addEventListener("pointerup", drop); list.addEventListener("pointercancel", drop);
  list.addEventListener("keydown", e => {
    const h = e.target.closest(".mi-grip"); if (!h || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return; e.preventDefault();
    const it = h.closest("li"), prev = it.previousElementSibling, next = it.nextElementSibling;
    if (e.key === "ArrowUp" && prev) list.insertBefore(it, prev); else if (e.key === "ArrowDown" && next) list.insertBefore(next, it); else return;
    h.focus(); announce(it);
  });
},

"swipe-actions"() {
  const list = document.querySelector("#d-swp"), status = document.querySelector("#d-swps"), W = 88;
  list.innerHTML = [["Repayment received", "Rp 2.150.000 from Rina Hartono"], ["New loan on marketplace", "CV Maju Jaya · 12.5% p.a."], ["Agreement signed", "Loan A2C-1042"]].map(r => `<div class="mi-swipe"><div><button class="act">Archive</button><div class="fg"><b>${r[0]}</b><span>${r[1]}</span></div></div></div>`).join("");
  const set = (r, open) => { r.classList.toggle("is-open", open); const f = r.querySelector(".fg"); f.classList.remove("is-drag"); f.style.transform = open ? `translateX(${-W}px)` : ""; };
  list.querySelectorAll(".mi-swipe").forEach(r => {
    const f = r.querySelector(".fg"); let x0 = null, ox = 0, dx = 0;
    f.addEventListener("pointerdown", e => {
      x0 = e.clientX; ox = dx = r.classList.contains("is-open") ? -W : 0; f.setPointerCapture(e.pointerId);
      list.querySelectorAll(".mi-swipe.is-open").forEach(o => { if (o !== r) set(o, false); });
    });
    f.addEventListener("pointermove", e => {
      if (x0 === null) return; let x = ox + e.clientX - x0;
      if (x > 0) x = 0; if (x < -W) x = -W + (x + W) * .3; // resistance past the action
      dx = x; f.classList.add("is-drag"); f.style.transform = `translateX(${x}px)`;
    });
    const up = () => { if (x0 === null) return; x0 = null; set(r, Math.abs(dx - ox) < 4 ? false : dx < -W / 2); };
    f.addEventListener("pointerup", up); f.addEventListener("pointercancel", up);
    const act = r.querySelector(".act");
    act.addEventListener("focus", () => set(r, true));
    act.addEventListener("click", () => {
      const next = r.nextSibling; r.classList.add("is-gone");
      const t = setTimeout(() => { r.remove(); r.classList.remove("is-gone"); set(r, false); }, MI.T(240));
      status.innerHTML = 'Archived. <button class="lnk">Undo</button>';
      status.querySelector("button").onclick = () => { clearTimeout(t); if (!r.parentNode) list.insertBefore(r, next && next.parentNode === list ? next : null); r.classList.remove("is-gone"); set(r, false); status.textContent = "Restored"; };
    });
  });
}

};

if (typeof module !== "undefined") module.exports = { DEMOS };
