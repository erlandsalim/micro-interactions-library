// Filter option highlight: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const box = document.querySelector("#d-opts"), m = document.querySelector("#d-optmsg");
  const opts = [...box.querySelectorAll(".mi-opt")], usable = opts.filter(o => o.getAttribute("aria-disabled") !== "true");
  let act = null;
  const light = o => { opts.forEach(x => x.classList.toggle("is-active", x === o)); act = o; if (o) { box.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); } };
  const count = () => { const n = usable.filter(o => o.getAttribute("aria-selected") === "true").reduce((a, o) => a + +o.dataset.n, 0); m.textContent = n ? `Showing ${n} loans` : "No grade picked, so all 57 loans are shown"; };
  const toggle = o => { if (!o || o.getAttribute("aria-disabled") === "true") return; o.setAttribute("aria-selected", o.getAttribute("aria-selected") !== "true"); count(); };
  box.addEventListener("mousemove", e => { const o = e.target.closest(".mi-opt"); if (o && o !== act && usable.includes(o)) light(o); });
  box.addEventListener("mouseleave", () => { if (document.activeElement !== box) light(null); });
  box.addEventListener("click", e => { const o = e.target.closest(".mi-opt"); if (o) { box.focus(); toggle(o); } });
  box.addEventListener("keydown", e => {
    const i = usable.indexOf(act);
    if (e.key === "ArrowDown") { e.preventDefault(); light(usable[Math.min(usable.length - 1, i + 1)]); }
    else if (e.key === "ArrowUp") { e.preventDefault(); light(usable[Math.max(0, i - 1)]); }
    else if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(act); }
  });
  box.addEventListener("focus", () => { if (!act) light(usable[0]); });
  box.addEventListener("blur", () => light(null));
}
