// Toast slide-in: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const toast = document.querySelector("#d-toast"); let t;
  const close = () => toast.classList.remove("is-open");
  const arm = () => { clearTimeout(t); t = setTimeout(close, MI.T(4000)); };
  document.querySelector("#d-toastb").addEventListener("click", () => { toast.classList.add("is-open"); arm(); });
  toast.addEventListener("mouseenter", () => clearTimeout(t));
  toast.addEventListener("mouseleave", arm);
  document.querySelector("#d-undo").addEventListener("click", close);
}
