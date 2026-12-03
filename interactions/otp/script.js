// OTP code input: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const input = document.querySelector("#d-otpi"), box = document.querySelector("#d-otp"), msg = document.querySelector("#d-otpm"), resend = document.querySelector("#d-otpr");
  const cells = [...box.querySelectorAll("span")], HINT = "Demo code: 123456";
  let tries = 3, timer, started = false;
  const draw = () => {
    const v = input.value;
    cells.forEach((c, i) => {
      const had = c.textContent; c.textContent = v[i] || "";
      c.classList.toggle("is-cur", document.activeElement === input && i === Math.min(v.length, 5));
      if (v[i] && !had) { c.classList.remove("is-fill"); void c.offsetWidth; c.classList.add("is-fill"); }
    });
  };
  const say = (t, color) => { msg.style.color = color || ""; msg.innerHTML = t; };
  const countdown = () => {
    let s = 30; clearInterval(timer);
    const tick = () => {
      if (s <= 0) { clearInterval(timer); resend.disabled = false; resend.textContent = "Resend code"; }
      else { resend.disabled = true; resend.textContent = `Resend code in 0:${String(s).padStart(2, "0")}`; s--; }
    };
    tick(); timer = setInterval(tick, 1000);
  };
  input.addEventListener("focus", () => { if (!started) { started = true; countdown(); } const n = input.value.length; input.setSelectionRange(n, n); draw(); });
  input.addEventListener("blur", draw);
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 6);
    if (box.dataset.st === "err") { box.dataset.st = ""; say(HINT); }
    draw();
    if (input.value.length < 6) return;
    const v = input.value; box.dataset.st = "busy"; input.disabled = true; say('<span class="mi-spin"></span> Verifying');
    setTimeout(() => {
      if (v === "123456") {
        box.dataset.st = "ok"; say("Verified", "var(--ok)");
        setTimeout(() => { input.disabled = false; input.value = ""; box.dataset.st = ""; say(HINT); draw(); }, MI.T(2500));
        return;
      }
      tries--; box.dataset.st = "err"; box.classList.remove("mi-shake"); void box.offsetWidth; box.classList.add("mi-shake"); input.value = "";
      if (tries > 0) { input.disabled = false; say(`Wrong code. ${tries} ${tries > 1 ? "tries" : "try"} left.`, "var(--err)"); input.focus(); }
      else say("Too many wrong codes. Request a new one.", "var(--err)");
      draw();
    }, MI.T(800));
  });
  resend.addEventListener("click", () => { tries = 3; input.disabled = false; input.value = ""; box.dataset.st = ""; say("New code sent. " + HINT); draw(); countdown(); input.focus(); });
}
