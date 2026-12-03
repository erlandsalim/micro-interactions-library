// Segmented control: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const seg = document.querySelector("#d-seg"), ind = seg.querySelector(".mi-seg-ind");
  const RET = { "1M": "1.04%", "3M": "3.18%", "6M": "6.41%", "1Y": "13.2%" };
  const pos = () => { const b = seg.querySelector("[aria-pressed=true]"); ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  seg.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); pos();
    document.querySelector("#d-segout").textContent = `Return over ${b.textContent}: ${RET[b.textContent]}`;
  });
  const ro = new ResizeObserver(pos); ro.observe(seg);
}
