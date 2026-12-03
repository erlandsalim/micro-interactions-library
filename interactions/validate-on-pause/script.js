// Validate when typing stops: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const f = document.querySelector("#d-acct"), m = document.querySelector("#d-acctm");
  let wait, req = 0, last = "";
  const set = (st, html) => { m.dataset.st = st; m.innerHTML = html; st === "err" ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid"); };
  const check = final => {
    clearTimeout(wait);
    const v = f.value.replace(/[\s-]/g, "");
    if (!v) return set("", "");
    if (/\D/.test(v)) return set("err", "Numbers only. Remove letters or symbols.");
    if (v.length > 10) return set("err", `BCA account numbers have 10 digits. You entered ${v.length}.`);
    if (v.length < 10) return final ? set("err", `BCA account numbers have 10 digits. You entered ${v.length}.`) : set("hint", `${10 - v.length} more digit${v.length === 9 ? "" : "s"}`);
    if (v === last && m.dataset.st) return;
    last = v; const id = ++req;
    set("busy", '<span class="mi-spin"></span>Checking account');
    setTimeout(() => {
      if (id !== req) return; // a newer keystroke happened; ignore this old answer
      v === "0000000000" ? set("err", "No BCA account with this number. Check and try again.") : set("ok", "Account holder: RINA HARTONO");
    }, MI.T(900));
  };
  f.addEventListener("input", () => { req++; last = ""; if (m.dataset.st !== "hint") set("", ""); clearTimeout(wait); wait = setTimeout(() => check(false), MI.T(700)); });
  f.addEventListener("paste", () => setTimeout(() => check(false), 0));
  f.addEventListener("blur", () => check(true));
}
