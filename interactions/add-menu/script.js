// Add button that morphs into a menu: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const w = document.querySelector("#d-add"), b = document.querySelector("#d-addb"), m = document.querySelector("#d-addmsg");
  const items = [...w.querySelectorAll("[role=menuitem]")];
  const isOpen = () => w.classList.contains("is-open");
  const set = (on, back) => {
    w.classList.toggle("is-open", on); b.setAttribute("aria-expanded", on);
    if (on) items[0].focus(); else if (back) b.focus();
  };
  b.addEventListener("click", e => set(!isOpen(), e.isTrusted));
  w.addEventListener("click", e => { const it = e.target.closest("[role=menuitem]"); if (it) { m.textContent = it.dataset.done; set(false, true); } });
  w.addEventListener("keydown", e => {
    if (!isOpen()) return;
    const i = items.indexOf(document.activeElement), go = n => { e.preventDefault(); items[(n + items.length) % items.length].focus(); };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i < 0 ? -1 : i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(-1);
    else if (e.key === "Escape") { e.preventDefault(); set(false, true); }
    else if (e.key === "Tab") set(false, false);
  });
  document.addEventListener("click", e => { if (isOpen() && !w.contains(e.target)) set(false, false); });
}
