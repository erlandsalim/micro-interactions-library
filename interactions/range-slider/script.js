// Range slider with value bubble: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const r = document.querySelector("#d-rng"), w = document.querySelector("#d-rngw"), o = document.querySelector("#d-rngo"), m = document.querySelector("#d-rngm");
  const draw = () => {
    const v = +r.value, p = (v - r.min) / (r.max - r.min);
    w.style.setProperty("--p", p.toFixed(4));
    o.textContent = `Rp ${v} jt`; r.setAttribute("aria-valuetext", `Rp ${v} juta`);
    m.textContent = `About Rp ${(Math.round(v * 1e6 * 1.12 / 12 / 1000) * 1000).toLocaleString("id-ID")} a month for 12 months`;
  };
  r.addEventListener("input", draw); draw();
}
