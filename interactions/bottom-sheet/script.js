// Bottom sheet: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const sh = document.querySelector("#d-sheet"), sc = document.querySelector("#d-scrim"), tb = document.querySelector("#d-sheetb");
  const opts = [...sh.querySelectorAll("button")];
  const open = () => { sh.classList.add("is-open"); sc.classList.add("is-open"); opts[0].focus(); };
  const close = () => { if (!sh.classList.contains("is-open")) return; sh.classList.remove("is-open"); sc.classList.remove("is-open"); tb.focus(); };
  tb.addEventListener("click", open);
  sc.addEventListener("click", close);
  sh.addEventListener("click", e => { const b = e.target.closest("[data-bank]"); if (b) { document.querySelector("#d-bank").textContent = b.dataset.bank; close(); } });
  sh.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const i = opts.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); opts[opts.length - 1].focus(); }
    else if (!e.shiftKey && i === opts.length - 1) { e.preventDefault(); opts[0].focus(); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}
