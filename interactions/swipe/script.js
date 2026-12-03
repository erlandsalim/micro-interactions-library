// Swipe to reveal actions: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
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
