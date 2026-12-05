// Toast slide-in: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const toast = document.querySelector("#d-toast"), tb = document.querySelector("#d-toastb"); let t;
  const close = () => { clearTimeout(t); toast.classList.remove("is-open"); };
  const arm = () => { clearTimeout(t); if (!toast.matches(":focus-within")) t = setTimeout(close, MI.T(4000)); };
  tb.addEventListener("click", () => { toast.classList.add("is-open"); arm(); });
  toast.addEventListener("mouseenter", () => clearTimeout(t));
  toast.addEventListener("mouseleave", arm);
  toast.addEventListener("focusin", () => clearTimeout(t));
  toast.addEventListener("focusout", e => { if (toast.classList.contains("is-open") && !toast.contains(e.relatedTarget)) arm(); });
  document.querySelector("#d-undo").addEventListener("click", () => { const had = toast.contains(document.activeElement); close(); if (had) tb.focus(); });
}
