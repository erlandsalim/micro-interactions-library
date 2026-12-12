// Auto-save indicator: demo behavior.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const f = document.querySelector("#d-as"), s = document.querySelector("#d-ass"), t = document.querySelector("#d-ast"), x = document.querySelector("#d-asx"), live = document.querySelector("#d-asl");
  let wait, slow, settle, saving = false, again = false, dirty = false;
  const hhmm = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  let shown = "";
  const set = (st, html, say) => {
    if (say) live.textContent = say;
    if (s.dataset.st === st && shown === html) return;
    shown = html; s.dataset.st = st; t.innerHTML = html; t.classList.remove("is-in"); void t.offsetWidth; t.classList.add("is-in");
  };
  const save = () => {
    clearTimeout(wait); if (!dirty) return;
    if (saving) { again = true; return; }
    saving = true; dirty = false; clearTimeout(settle);
    slow = setTimeout(() => set("saving", "Saving…"), MI.T(300));
    setTimeout(() => {
      clearTimeout(slow); saving = false;
      if (x.checked) { dirty = true; again = false; set("err", 'Couldn’t save. <button class="lnk" type="button">Retry</button>', "Couldn't save. Your text is kept on this device."); return; }
      set("saved", "Saved", "Saved");
      settle = setTimeout(() => set("idle", "Saved at " + hhmm()), MI.T(2000));
      if (again) { again = false; dirty = true; save(); }
    }, MI.T(900));
  };
  f.addEventListener("input", () => {
    dirty = true; clearTimeout(wait);
    if (!saving && s.dataset.st !== "err") { clearTimeout(settle); set("idle", "Unsaved changes"); }
    wait = setTimeout(save, MI.T(1000));
  });
  f.addEventListener("blur", save);
  s.addEventListener("click", e => { if (e.target.closest("button")) save(); });
  x.addEventListener("change", () => { if (!x.checked && s.dataset.st === "err") save(); });
}
