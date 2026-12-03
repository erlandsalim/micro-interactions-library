// Dropdown menu: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const mb = document.querySelector("#d-menub"), mn = document.querySelector("#d-menu");
  const set = on => { mn.classList.toggle("is-open", on); mb.setAttribute("aria-expanded", on); };
  mb.addEventListener("click", e => { e.stopPropagation(); set(!mn.classList.contains("is-open")); });
  mn.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { document.querySelector("#d-sort").textContent = b.textContent; set(false); } });
  document.addEventListener("click", e => { if (!e.target.closest(".mi-menuwrap")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
}
