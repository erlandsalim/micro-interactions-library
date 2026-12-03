// Progress bar: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const bar = document.querySelector("#d-bar"), pct = document.querySelector("#d-pct"); let t;
  document.querySelector("#d-progb").addEventListener("click", e => {
    clearInterval(t); let v = 0; const btn = e.currentTarget; bar.classList.remove("is-done"); btn.textContent = "Uploading";
    const set = n => { bar.firstElementChild.style.width = n + "%"; bar.setAttribute("aria-valuenow", n); pct.textContent = n + "%"; };
    set(0);
    t = setInterval(() => {
      v = Math.min(100, v + Math.round(8 + Math.random() * 18)); set(v);
      if (v >= 100) { clearInterval(t); bar.classList.add("is-done"); pct.textContent = "Uploaded"; btn.textContent = "Upload again"; }
    }, MI.T(380));
  });
}
