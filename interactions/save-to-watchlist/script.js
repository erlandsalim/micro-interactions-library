// Save to watchlist: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const b = document.querySelector("#d-like"); let n = 38;
  b.addEventListener("click", () => {
    const on = !b.classList.contains("is-on"); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
    n += on ? 1 : -1; document.querySelector("#d-likec").textContent = n + " lenders watching";
  });
}
