// Badge bump: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const bd = document.querySelector("#d-badge"); let n = 2;
  document.querySelector("#d-badgeb").addEventListener("click", () => {
    n++; bd.textContent = n > 99 ? "99+" : n; bd.classList.remove("is-bump"); void bd.offsetWidth; bd.classList.add("is-bump");
  });
}
