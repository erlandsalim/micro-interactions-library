// Step progress: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const $ = s => document.querySelector(s);
  const lis = [...$("#d-steps").children], m = $("#d-stepm"), back = $("#d-stepb"), next = $("#d-stepn"), rej = $("#d-stepx");
  const NAMES = ["Your details", "ID photo", "Selfie", "Bank account"], N = NAMES.length;
  let st = ["done", "todo", "todo", "todo"], cur = 1;
  const render = () => {
    const had = document.activeElement;
    lis.forEach((li, i) => {
      const b = li.firstElementChild;
      li.dataset.st = i === cur && st[i] !== "err" ? "cur" : st[i];
      i === cur ? li.setAttribute("aria-current", "step") : li.removeAttribute("aria-current");
      b.disabled = !(st[i] === "done" && i !== cur);
      b.lastElementChild.textContent = st[i] === "done" ? ", completed" : st[i] === "err" ? ", needs attention" : "";
    });
    back.disabled = cur <= 0; rej.setAttribute("aria-disabled", st[1] !== "done"); // stays focusable so the keyboard order never changes
    next.textContent = cur < 0 ? "Start again" : "Continue";
    m.textContent = cur < 0 ? `All ${N} steps done. We are reviewing your application.` : `Step ${cur + 1} of ${N}: ${NAMES[cur]}` + (st[cur] === "err" ? " needs attention. The photo is blurry, so please take it again." : "");
    if (had && had.disabled) next.focus({ preventScroll: true }); // a control that just turned off must not drop focus to the page
  };
  next.addEventListener("click", () => {
    if (cur < 0) { st = ["done", "todo", "todo", "todo"]; cur = 1; }
    else { st[cur] = "done"; cur = st.findIndex(x => x !== "done"); }
    render();
  });
  back.addEventListener("click", () => { cur--; render(); });
  $("#d-steps").addEventListener("click", e => { const b = e.target.closest("button"); if (b && !b.disabled) { cur = lis.indexOf(b.parentElement); render(); } });
  rej.addEventListener("click", () => { if (rej.getAttribute("aria-disabled") === "true") return; st[1] = "err"; cur = 1; render(); });
  render();
}
