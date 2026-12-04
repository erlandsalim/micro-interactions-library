// Transaction status: demo behaviour.
// MI.T(ms) is a timer helper; replace it with plain numbers in your own code.
window.MI = window.MI || { T: ms => ms, off: () => matchMedia("(prefers-reduced-motion: reduce)").matches, k: () => 1 };
{
  const $ = s => document.querySelector(s);
  const tx = $("#d-txn").firstElementChild, t = $("#d-txnt"), s = $("#d-txns"), a = $("#d-txna"); let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, MI.T(ms)));
  const done = (st, title, acts) => { tx.dataset.st = st; t.textContent = title; s.textContent = ""; a.innerHTML = acts; t.focus({ preventScroll: true }); };
  // Retry sends the same reference (the idempotency key), so the bank can never move the money twice.
  const run = retry => {
    if (tx.dataset.st === "busy") return;
    const mode = retry ? "ok" : $("input[name=d-txno]:checked").value;
    tx.dataset.st = "busy"; t.textContent = "Processing your withdrawal"; s.textContent = "This usually takes a few seconds."; a.innerHTML = "";
    if (mode === "slow") later(() => { s.innerHTML = 'Still processing. You can leave this page; we will notify you when it lands. <button class="lnk" data-act="hist">View history</button>'; a.innerHTML = '<button class="b" data-act="done">Back</button>'; }, 8000);
    else if (mode === "fail") later(() => done("fail", "Withdrawal failed", '<button class="b pri" data-act="retry">Try again</button><button class="b" data-act="done">Back</button>'), 1500);
    else later(() => done("ok", "Withdrawal successful", '<button class="b" data-act="done">Done</button>'), 1500);
  };
  $("#d-txnb").addEventListener("click", () => run(false));
  $("#d-txn").addEventListener("click", e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    if (b.dataset.act === "retry") run(true);
    else if (b.dataset.act === "hist") s.firstChild.nodeValue = "History opens here in the app. ";
    else { timers.forEach(clearTimeout); timers = []; tx.dataset.st = "idle"; t.textContent = ""; s.textContent = ""; a.innerHTML = ""; $("#d-txnb").focus({ preventScroll: true }); }
  });
}
