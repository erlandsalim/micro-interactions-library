// PIN pad: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const w = document.querySelector("#d-pin"), dots = document.querySelector("#d-pind"), m = document.querySelector("#d-pinm");
  const cells = [...dots.children], keys = [...w.querySelectorAll(".mi-keys button")], HINT = "Demo PIN: 123456";
  let pin = "", tries = 3, busy = false, locked = false, timer;
  const draw = () => {
    cells.forEach((c, i) => c.classList.toggle("is-fill", i < pin.length));
    dots.setAttribute("aria-label", `${pin.length} of 6 digits entered`);
  };
  const say = (t, c) => { m.style.color = c || ""; m.textContent = t; };
  const lock = on => { locked = on; keys.forEach(k => { if (k.dataset.k !== "forgot") k.disabled = on; }); };
  const lockout = () => {
    let s = 15; lock(true); clearInterval(timer);
    const tick = () => {
      if (s <= 0) { clearInterval(timer); lock(false); tries = 3; say(HINT); return; }
      say(`Too many wrong PINs. Try again in 0:${String(s).padStart(2, "0")}`, "var(--err)"); s--;
    };
    tick(); timer = setInterval(tick, 1000);
  };
  const submit = () => {
    busy = true; say("Checking");
    setTimeout(() => {
      if (pin === "123456") {
        dots.dataset.st = "ok"; say("PIN accepted", "var(--ok)");
        setTimeout(() => { pin = ""; dots.dataset.st = ""; busy = false; draw(); say(HINT); }, MI.T(2000));
        return;
      }
      tries--; dots.dataset.st = "err"; dots.classList.remove("mi-shake"); void dots.offsetWidth; dots.classList.add("mi-shake");
      if (tries > 0) say(`Wrong PIN. ${tries} ${tries > 1 ? "tries" : "try"} left.`, "var(--err)");
      setTimeout(() => { pin = ""; dots.dataset.st = ""; busy = false; draw(); if (tries <= 0) lockout(); }, MI.T(600));
    }, MI.T(500));
  };
  const press = k => {
    if (k === "forgot") { if (!locked) say("In the app, this opens PIN reset."); return; }
    if (busy || locked) return;
    if (k === "del") pin = pin.slice(0, -1);
    else if (pin.length < 6) pin += k;
    draw(); if (pin.length === 6) submit();
  };
  w.querySelector(".mi-keys").addEventListener("click", e => { const b = e.target.closest("button"); if (b) press(b.dataset.k); });
  w.addEventListener("keydown", e => {
    if (/^\d$/.test(e.key)) { e.preventDefault(); press(e.key); }
    else if (e.key === "Backspace") { e.preventDefault(); press("del"); }
  });
}
