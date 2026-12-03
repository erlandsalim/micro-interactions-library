// Drag to reorder: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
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
}
