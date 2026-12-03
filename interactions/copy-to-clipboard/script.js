// Copy to clipboard: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const B = document.querySelector("#d-copy"), tip = B.nextElementSibling; let t;
  B.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("8808081234567890"); tip.textContent = "Copied"; } catch (_) { tip.textContent = "Copied (demo)"; }
    B.classList.add("is-done"); tip.classList.add("is-on"); clearTimeout(t);
    t = setTimeout(() => { B.classList.remove("is-done"); tip.classList.remove("is-on"); }, MI.T(1500));
  });
}
