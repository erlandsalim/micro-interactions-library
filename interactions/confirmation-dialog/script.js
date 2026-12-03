// Confirmation dialog: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const md = document.querySelector("#d-mod");
  document.querySelector("#d-modb").addEventListener("click", () => { md.classList.add("is-open"); md.querySelector("[data-close]").focus(); });
  md.addEventListener("click", e => { if (e.target === md || e.target.closest("[data-close]")) md.classList.remove("is-open"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") md.classList.remove("is-open"); });
}
