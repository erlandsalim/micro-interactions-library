// Skeleton loader: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const box = document.querySelector("#d-skel");
  const ROWS = [["Rina Hartono", "Repaid Rp 2.150.000", "On time"], ["CV Maju Jaya", "Funded Rp 25.000.000", "Active"], ["Budi Santoso", "Repaid Rp 980.000", "On time"]];
  const run = () => {
    box.setAttribute("aria-busy", "true");
    box.innerHTML = ROWS.map(() => '<div class="lr"><i class="av"></i><div class="t"><i class="mi-skel" style="width:70%"></i><i class="mi-skel" style="width:45%"></i></div><i class="mi-skel" style="width:52px"></i></div>').join("");
    setTimeout(() => {
      box.setAttribute("aria-busy", "false");
      box.innerHTML = ROWS.map(r => `<div class="lr mi-fade-in"><i class="av"></i><div class="t"><b>${r[0]}</b><span>${r[1]}</span></div><span class="k">${r[2]}</span></div>`).join("");
    }, MI.T(1600));
  };
  run(); document.querySelector("#d-skelb").addEventListener("click", run);
}
