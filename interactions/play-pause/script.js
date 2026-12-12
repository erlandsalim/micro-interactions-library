// Play to pause icon morph: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const b = document.querySelector("#d-play"), bar = document.querySelector("#d-pbar"), tm = document.querySelector("#d-ptime");
  const LEN = 30, fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  let t = 0, tick = 0;
  const draw = () => { bar.style.transform = `scaleX(${t / LEN})`; tm.textContent = `${fmt(t)} / ${fmt(LEN)}`; };
  const set = on => {
    b.classList.toggle("is-on", on); b.setAttribute("aria-label", on ? "Pause" : "Play");
    clearInterval(tick);
    if (!on) return;
    if (t >= LEN) { t = 0; draw(); }
    tick = setInterval(() => { t = Math.min(LEN, t + .25); draw(); if (t >= LEN) set(false); }, 250);
  };
  b.addEventListener("click", () => set(!b.classList.contains("is-on")));
}
