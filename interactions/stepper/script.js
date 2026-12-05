// Stepper with hold to repeat: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const box = document.querySelector("#d-stp"), f = document.querySelector("#d-stpv"), m = document.querySelector("#d-stpm");
  const MIN = 3, MAX = 24, STEP = 3, HINT = "3 to 24 months, in steps of 3. Hold + to repeat.";
  let v = 12, hold, rep;
  const btn = d => box.querySelector(`[data-d="${d}"]`);
  const stop = () => { clearTimeout(hold); clearTimeout(rep); };
  const show = dir => {
    f.value = v; f.setAttribute("aria-valuenow", v); f.setAttribute("aria-valuetext", v + " months");
    btn(-1).setAttribute("aria-disabled", v <= MIN); btn(1).setAttribute("aria-disabled", v >= MAX);
    if (dir) { f.classList.remove("is-up", "is-down"); void f.offsetWidth; f.classList.add(dir > 0 ? "is-up" : "is-down"); }
  };
  const step = d => {
    const n = v + d * STEP;
    if (n < MIN || n > MAX) {
      stop(); box.classList.remove("mi-shake"); void box.offsetWidth; box.classList.add("mi-shake");
      m.textContent = d > 0 ? `${MAX} months is the longest tenor` : `${MIN} months is the shortest tenor`;
      return false;
    }
    v = n; m.textContent = HINT; show(d); return true;
  };
  box.querySelectorAll("button").forEach(b => {
    const d = +b.dataset.d;
    b.addEventListener("pointerdown", e => {
      if (e.button) return; e.preventDefault(); b.focus();
      if (!step(d)) return;
      let n = 0;
      const again = () => { if (step(d)) rep = setTimeout(again, ++n > 4 ? 70 : 150); };
      hold = setTimeout(again, 400);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(t => b.addEventListener(t, stop));
    b.addEventListener("click", e => { if (e.detail === 0) step(d); }); // Enter and Space from the keyboard
  });
  f.addEventListener("keydown", e => { if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); step(e.key === "ArrowUp" ? 1 : -1); } });
  f.addEventListener("input", () => { f.value = f.value.replace(/\D/g, "").slice(0, 2); });
  f.addEventListener("blur", () => {
    const raw = +f.value || MIN, n = Math.min(MAX, Math.max(MIN, Math.round(raw / STEP) * STEP));
    m.textContent = n !== raw ? `Changed to ${n} months, the nearest tenor on offer` : HINT;
    v = n; show(0);
  });
  show(0);
}
