// Toggle switch: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const S = document.querySelector("#d-sw");
  S.addEventListener("click", () => {
    const on = S.getAttribute("aria-checked") !== "true";
    S.setAttribute("aria-checked", on);
    document.querySelector("#d-swl").textContent = on ? "Auto-invest on" : "Auto-invest off";
  });
}
