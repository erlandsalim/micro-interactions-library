// Inline validation: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const nik = document.querySelector("#d-nik"), m = document.querySelector("#d-nikmsg");
  const bad = text => { nik.setAttribute("aria-invalid", "true"); m.style.color = "var(--err)"; m.textContent = text; };
  const check = submit => {
    const v = nik.value.replace(/\D/g, "");
    if (!nik.value) { if (!submit) return; bad("Enter your NIK"); }
    else if (v.length !== 16) bad(`NIK has 16 digits. You entered ${v.length}.`);
    else { nik.setAttribute("aria-invalid", "false"); m.style.color = "var(--ok)"; m.textContent = "Looks right"; }
    if (submit && nik.getAttribute("aria-invalid") === "true") { nik.classList.remove("mi-shake"); void nik.offsetWidth; nik.classList.add("mi-shake"); }
  };
  nik.addEventListener("blur", () => check(false));
  document.querySelector("#d-nikb").addEventListener("click", () => check(true));
  nik.addEventListener("input", () => { nik.removeAttribute("aria-invalid"); m.textContent = ""; });
}
