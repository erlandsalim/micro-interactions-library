// Show and hide password: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const f = document.querySelector("#d-pw"), b = document.querySelector("#d-pwb");
  let had = false;
  b.addEventListener("pointerdown", e => { had = document.activeElement === f; if (had) e.preventDefault(); });
  b.addEventListener("click", () => {
    const s = f.selectionStart, e = f.selectionEnd, show = f.type === "password";
    f.type = show ? "text" : "password"; b.setAttribute("aria-pressed", show);
    if (had) { f.focus(); f.setSelectionRange(s, e); }
    had = false;
  });
}
