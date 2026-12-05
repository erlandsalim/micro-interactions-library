// Character counter: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const f = document.querySelector("#d-cc"), n = document.querySelector("#d-ccn"), live = document.querySelector("#d-ccl"), MAX = 50;
  let band = "";
  const draw = () => {
    const len = f.value.length, left = MAX - len;
    const st = left < 0 ? "over" : len >= MAX * .8 ? "near" : "";
    n.dataset.st = st;
    n.textContent = st === "over" ? `${-left} over` : st === "near" ? `${left} left` : `${len} / ${MAX}`;
    st === "over" ? f.setAttribute("aria-invalid", "true") : f.removeAttribute("aria-invalid");
    const b = left < 0 ? "over" : left === 0 ? "zero" : left <= 10 ? "ten" : "";
    if (b === band) return;
    if (b === "over" || (b === "zero" && band !== "over")) { n.classList.remove("is-bump"); void n.offsetWidth; n.classList.add("is-bump"); }
    live.textContent = b === "over" ? "Over the 50 character limit" : b === "zero" ? "Limit reached" : b === "ten" ? `${left} characters left` : "";
    band = b;
  };
  f.addEventListener("input", draw); draw();
}
