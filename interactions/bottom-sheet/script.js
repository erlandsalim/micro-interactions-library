// Bottom sheet: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const sh = document.querySelector("#d-sheet"), sc = document.querySelector("#d-scrim");
  const set = on => { sh.classList.toggle("is-open", on); sc.classList.toggle("is-open", on); };
  document.querySelector("#d-sheetb").addEventListener("click", () => set(true));
  sc.addEventListener("click", () => set(false));
  sh.addEventListener("click", e => { const b = e.target.closest("[data-bank]"); if (b) { document.querySelector("#d-bank").textContent = b.dataset.bank; set(false); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
}
