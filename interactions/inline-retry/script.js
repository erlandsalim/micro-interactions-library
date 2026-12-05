// Inline retry: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const box = document.querySelector("#d-rtyb"), btn = document.querySelector("#d-rtyx"), msg = document.querySelector("#d-rtym"), list = box.querySelector(".mi-rty-list"), live = document.querySelector("#d-rtyl"), head = document.querySelector("#d-rtyh"), reset = document.querySelector("#d-rtyr");
  const ROWS = [["Rina Hartono", "Rp 2.150.000 · Today"], ["CV Maju Jaya", "Rp 4.375.000 · 2 Dec"], ["Toko Sinar Abadi", "Rp 1.020.000 · 28 Nov"]];
  let fails = 0;
  btn.addEventListener("click", () => {
    if (box.dataset.st === "busy") return;
    box.dataset.st = "busy"; btn.setAttribute("aria-disabled", "true"); live.textContent = "Loading repayments";
    const ok = document.querySelector('input[name="d-rtyo"]:checked').value === "ok";
    setTimeout(() => {
      btn.removeAttribute("aria-disabled");
      if (ok) {
        fails = 0; box.dataset.st = "ok"; reset.hidden = false;
        list.innerHTML = ROWS.map(r => `<div><span>${r[0]}</span><span class="num">${r[1]}</span></div>`).join("");
        live.textContent = "Repayments loaded"; head.focus({ preventScroll: true });
        return;
      }
      fails++; box.dataset.st = "err";
      msg.textContent = fails >= 3 ? "Still couldn't load. Check your connection, or contact support." : "Couldn't load repayments.";
      live.textContent = msg.textContent;
    }, MI.T(1200));
  });
  reset.addEventListener("click", () => { box.dataset.st = "err"; reset.hidden = true; fails = 0; msg.textContent = "Couldn't load repayments."; btn.focus(); });
}
