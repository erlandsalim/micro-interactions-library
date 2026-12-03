// Amount input formatting: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const f = document.querySelector("#d-amt"), m = document.querySelector("#d-amtm");
  const BAL = 125400000, DEF = "Min Rp 100.000 · Balance Rp 125.400.000", fmt = n => n.toLocaleString("id-ID");
  const check = final => {
    const n = +f.value.replace(/\D/g, "") || 0, over = n > BAL, low = final && n > 0 && n < 100000;
    over || low ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid");
    m.style.color = over || low ? "var(--err)" : "";
    m.textContent = over ? "More than your balance of Rp 125.400.000" : low ? "Minimum is Rp 100.000" : n ? `You will fund Rp ${fmt(n)}` + (n < 100000 ? " · min Rp 100.000" : "") : DEF;
  };
  f.addEventListener("input", () => {
    const s = f.value.replace(/,\d{0,2}$/, "");                        // drop ",00" decimals from pasted amounts
    const before = s.slice(0, f.selectionStart).replace(/\D/g, "").length; // digits left of the caret
    const d = s.replace(/\D/g, "").replace(/^0+/, "").slice(0, 13);
    f.value = d ? fmt(+d) : "";
    let p = 0, c = 0; while (p < f.value.length && c < before) { if (/\d/.test(f.value[p])) c++; p++; }
    f.setSelectionRange(p, p); check(false);
  });
  f.addEventListener("blur", () => check(true));
  document.querySelectorAll("[data-amt]").forEach(b => b.addEventListener("click", () => { f.value = fmt(b.dataset.amt === "max" ? BAL : +b.dataset.amt); check(false); }));
}
