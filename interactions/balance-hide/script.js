// Show and hide balance: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const w = document.querySelector("#d-wal"), b = document.querySelector("#d-eye");
  const set = on => { w.classList.toggle("is-masked", on); b.setAttribute("aria-pressed", on); };
  let saved = "0"; try { saved = localStorage.getItem("mi-balance-hidden") || "0"; } catch (_) {}
  w.classList.add("no-tr"); set(saved === "1"); void w.offsetWidth; w.classList.remove("no-tr"); // restore without animation
  b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed") !== "true"; set(on);
    try { localStorage.setItem("mi-balance-hidden", on ? "1" : "0"); } catch (_) {}
  });
}
