// Loading to success button: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const $ = s => document.querySelector(s);
  const L = $("#d-load"), M = $("#d-loadmsg");
  L.addEventListener("click", () => {
    if (L.dataset.state === "loading") return;
    if (L.dataset.state === "success") { L.dataset.state = "idle"; L.textContent = "Disburse Rp 50.000.000"; M.textContent = ""; return; }
    L.dataset.state = "loading"; L.innerHTML = '<span class="mi-spin"></span>Processing'; M.textContent = ""; M.style.color = "";
    setTimeout(() => {
      if ($("#d-fail").checked) { L.dataset.state = "idle"; L.textContent = "Try again"; M.style.color = "var(--err)"; M.textContent = "Transfer failed. Your money has not moved."; }
      else { L.dataset.state = "success"; L.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Disbursed'; M.textContent = "Tap again to reset the demo."; }
    }, MI.T(1500));
  });
}
