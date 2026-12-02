// Number count-up: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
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
}
