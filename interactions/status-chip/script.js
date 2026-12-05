// Status change chip: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const chip = document.querySelector("#d-chip"), btn = document.querySelector("#d-chipb"), live = document.querySelector("#d-chipl"), t = chip.querySelector(".mi-chip-t");
  const ST = [["funding", "Funding"], ["funded", "Funded"], ["repaying", "Repaying"], ["late", "Late 3 days"], ["repaid", "Repaid"]];
  let i = 0, clean;
  btn.addEventListener("click", () => {
    i = (i + 1) % ST.length;
    const w0 = chip.offsetWidth;
    t.querySelectorAll(".is-out").forEach(s => s.remove());
    t.lastElementChild.className = "is-out";
    const nu = document.createElement("span"); nu.className = "is-in"; nu.textContent = ST[i][1]; t.appendChild(nu);
    chip.dataset.st = ST[i][0];
    const w1 = chip.offsetWidth;
    chip.style.width = w0 + "px"; void chip.offsetWidth; chip.style.width = w1 + "px";
    chip.classList.remove("is-pulse"); void chip.offsetWidth; chip.classList.add("is-pulse");
    live.textContent = `Loan LN-1042 is now ${ST[i][1]}`;
    clearTimeout(clean); clean = setTimeout(() => { chip.style.width = ""; t.querySelectorAll(".is-out").forEach(s => s.remove()); }, MI.T(320));
  });
}
