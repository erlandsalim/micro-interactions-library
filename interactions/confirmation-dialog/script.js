// Confirmation dialog: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const md = document.querySelector("#d-mod"), tb = document.querySelector("#d-modb"), bs = [...md.querySelectorAll("button")];
  const close = () => { if (!md.classList.contains("is-open")) return; md.classList.remove("is-open"); tb.focus(); };
  tb.addEventListener("click", () => { md.classList.add("is-open"); bs[0].focus(); });
  md.addEventListener("click", e => { if (e.target === md || e.target.closest("[data-close]")) close(); });
  md.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const i = bs.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); bs[bs.length - 1].focus(); }
    else if (!e.shiftKey && i === bs.length - 1) { e.preventDefault(); bs[0].focus(); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}
