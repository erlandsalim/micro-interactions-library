// Pull to refresh: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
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
}
