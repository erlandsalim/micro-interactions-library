// Info tooltip: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const tips = [...document.querySelectorAll("#d-tip1,#d-tip2")].map(tip => ({ tip, w: tip.parentElement, btn: tip.parentElement.querySelector(".mi-info"), pinned: false, hover: false, focus: false, st: 0, ht: 0 }));
  const upd = t => {
    const on = t.pinned || t.hover || t.focus;
    if (on === t.tip.classList.contains("is-on")) return;
    if (on) {
      tips.forEach(o => { if (o !== t) { o.pinned = o.hover = o.focus = false; clearTimeout(o.st); clearTimeout(o.ht); o.tip.classList.remove("is-on"); } });
      t.tip.dataset.side = t.btn.getBoundingClientRect().top < t.tip.offsetHeight + 16 ? "bottom" : "top";
    }
    t.tip.classList.toggle("is-on", on);
  };
  const off = t => { t.pinned = t.hover = t.focus = false; clearTimeout(t.st); clearTimeout(t.ht); upd(t); };
  tips.forEach(t => {
    const enter = e => { if (e.pointerType !== "mouse") return; clearTimeout(t.ht); if (e.currentTarget === t.btn && !t.hover) { clearTimeout(t.st); t.st = setTimeout(() => { t.hover = true; upd(t); }, MI.T(300)); } };
    const leave = e => { if (e.pointerType !== "mouse") return; clearTimeout(t.st); clearTimeout(t.ht); t.ht = setTimeout(() => { t.hover = false; upd(t); }, MI.T(100)); };
    t.btn.addEventListener("pointerenter", enter); t.tip.addEventListener("pointerenter", enter);
    t.btn.addEventListener("pointerleave", leave); t.tip.addEventListener("pointerleave", leave);
    t.btn.addEventListener("focus", () => { if (t.btn.matches(":focus-visible")) { t.focus = true; upd(t); } });
    t.btn.addEventListener("blur", () => { t.focus = false; upd(t); });
    t.btn.addEventListener("click", () => { clearTimeout(t.st); if (t.pinned) off(t); else { t.pinned = true; upd(t); } });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") tips.forEach(t => { if (t.tip.classList.contains("is-on")) off(t); }); });
  document.addEventListener("pointerdown", e => tips.forEach(t => { if (!t.w.contains(e.target)) off(t); }));
}
