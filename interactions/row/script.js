// Table row hover and select: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const t = document.querySelector("#d-rows"), m = document.querySelector("#d-rowmsg");
  const pick = r => {
    t.querySelectorAll(".mi-row").forEach(x => x.setAttribute("aria-selected", x === r));
    m.textContent = `Selected ${r.cells[0].textContent} · ${r.cells[1].textContent} for ${r.cells[2].textContent}`;
  };
  t.addEventListener("click", e => {
    const r = e.target.closest(".mi-row"); if (!r) return;
    if (String(window.getSelection()).length) return;
    pick(r);
  });
  t.addEventListener("keydown", e => {
    const r = e.target.closest(".mi-row"); if (!r) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(r); }
  });
}
