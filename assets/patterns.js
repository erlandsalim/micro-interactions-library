const TOKENS_CSS = `:root{
  /* Durations */
  --dur-instant:100ms;  /* press, color change on hover */
  --dur-fast:150ms;     /* hover, small menus, label moves */
  --dur-base:220ms;     /* toggles, checkboxes, tabs, exits */
  --dur-slow:300ms;     /* toasts, sheets, modals entering */
  --dur-slower:450ms;   /* large panels, page-level moves */
  --dur-spin:700ms;     /* one spinner rotation */
  --dur-count:600ms;    /* number count-up */

  /* Easing */
  --ease-out:cubic-bezier(.2,.8,.2,1);      /* things entering */
  --ease-in:cubic-bezier(.4,0,1,1);         /* things leaving */
  --ease-move:cubic-bezier(.4,0,.2,1);      /* things moving on screen */
  --ease-spring:cubic-bezier(.34,1.56,.64,1); /* reactions only */

  /* Colors: map these to your design system */
  color-scheme:light dark;
  --ink:light-dark(#141517,#eceef0);   --muted:light-dark(#5c6168,#a3a8ae);
  --panel:light-dark(#ffffff,#24272b); --well:light-dark(#e3e6e9,#30343a);
  --line:light-dark(#d5d8dc,#33373c);  --track:light-dark(#b9bec4,#4d5259);
  --accent:light-dark(#ff4f00,#ff6a26);
  --ok:light-dark(#1b7f4b,#4cc489);    --ok-bg:light-dark(#e3f4ea,#173a28);
  --err:light-dark(#c4281c,#ff7b6e);   --err-bg:light-dark(#fdeceb,#3d1a17);
}
@media (prefers-reduced-motion:reduce){
  :root{--dur-fast:1ms;--dur-base:1ms;--dur-slow:1ms;--dur-slower:1ms;--dur-count:1ms}
  .mi-shake,.mi-like.is-on svg,.mi-badge.is-bump,.mi-otp span.is-fill,.mi-ptr-new{animation:none}
}`;

const RULES = [
  ["Every animation answers a question", "What happened, where did it go, or is it working. If removing it loses nothing, remove it."],
  ["Exit faster than enter", "Entering uses ease-out at full duration. Leaving uses ease-in at about 70% of that."],
  ["Distance sets duration", "A button press is 100ms. A sheet crossing the screen is 300ms. Nothing in the UI goes past 500ms."],
  ["Frequency shortens it", "Something seen 50 times a day gets the shortest, quietest version."],
  ["Never block input", "People can keep tapping while things move. Only lock what would cause a double submit."],
  ["Respect reduced motion", "Feedback stays (color, text, icons). Movement, bounce and shake go."],
  ["Truth before delight", "Never show success before the server confirms it, especially with money."],
  ["Gestures always have a fallback", "Pull, drag and swipe are shortcuts. Each one needs a button, key or menu that does the same thing."]
];

const PATTERNS = [
{
  id:"button-press", cat:"Press and hover", name:"Button press",
  use:"Any tappable element: buttons, cards, list rows, icon buttons.",
  avoid:"Disabled elements, and text links inside paragraphs.",
  trigger:"Pointer or key down on the element.",
  rules:["Scale to 0.96 while held, return on release.","Drag off the element cancels the action, and the scale returns.","Space and Enter show the same pressed state as a tap."],
  feedback:"Element shrinks slightly. Optional light haptic on mobile.",
  edge:["Fast taps under 100ms must still register the action.","Do not combine with a color flash; one signal is enough."],
  timing:"--dur-instant, --ease-out",
  a11y:"Essential. Keep it, the movement is tiny.",
  demo:`<button class="b pri mi-press">Fund loan</button>`,
  css:`.mi-press{transition:transform var(--dur-instant) var(--ease-out)}
.mi-press:active{transform:scale(.96)}`
},
{
  id:"hover-lift", cat:"Press and hover", name:"Hover lift",
  use:"Clickable cards and rows on desktop, so people know the whole block is a target.",
  avoid:"Touch devices, and blocks that are not clickable.",
  trigger:"Mouse pointer enters the element.",
  rules:["Move up 2px and strengthen the border.","Only on devices that can hover (media query).","Never put essential information only on hover."],
  feedback:"Card rises slightly; border darkens.",
  edge:["Keyboard focus needs its own visible focus ring.","Large grids: do not lift neighbours or reflow the layout."],
  timing:"--dur-fast, --ease-out",
  a11y:"Non-essential. Off under reduced motion; border change stays.",
  demo:`<div class="tile mi-lift" tabindex="0"><b>Loan A2C-1042</b><span>12.5% p.a. · 6 months · Grade B</span></div>`,
  css:`.mi-lift{transition:transform var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out)}
@media (hover:hover){.mi-lift:hover{transform:translateY(-2px);border-color:var(--ink)}}`
},
{
  id:"table-row", cat:"Press and hover", name:"Table row hover and select",
  use:"Tables where clicking a row opens or selects it: loan lists, transactions, lender portfolios.",
  avoid:"Read-only tables. A hover highlight on rows that do nothing promises an action that never comes.",
  trigger:"Pointer enters a row (hover); click, tap or Enter on a row (select).",
  rules:["Hover tints the whole row and a chevron slides in at the end, so the row reads as one target.","Click selects the row: a stronger tint plus a check, and the detail area updates.","Hover and selected look different, so people can tell where they are pointing from what they picked.","Every row is focusable; Enter or Space selects, and the focus ring matches the hover tint."],
  feedback:"Row tint on hover, chevron on hover, stronger tint and check on select.",
  edge:["Text selection: a drag inside a row selects text and does not trigger the row.","Links or buttons inside a row keep their own action and do not select the row.","Touch screens have no hover: show the chevron on every row instead.","Multi-select tables use a checkbox column, not row clicks alone."],
  timing:"Hover --dur-instant, chevron and select --dur-fast, --ease-out",
  a11y:"Essential. Tint and check carry the state; aria-selected on the row.",
  demo:`<div class="col wide"><table class="mi-table" id="d-rows"><thead><tr><th>Loan</th><th>Rate</th><th>Tenor</th><th></th></tr></thead><tbody><tr class="mi-row" tabindex="0" aria-selected="false"><td>A2C-1042</td><td class="num">12.5%</td><td>6 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr><tr class="mi-row" tabindex="0" aria-selected="false"><td>A2C-1043</td><td class="num">14.0%</td><td>12 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr><tr class="mi-row" tabindex="0" aria-selected="false"><td>A2C-1047</td><td class="num">11.2%</td><td>3 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr></tbody></table><p class="msg" id="d-rowmsg" role="status">Hover a row, then click to select it.</p></div>`,
  css:`.mi-row{cursor:pointer;transition:background-color var(--dur-instant) var(--ease-out)}
.mi-row .go svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;opacity:0;transform:translateX(-4px);transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)}
@media (hover:hover){.mi-row:hover{background:var(--well)}.mi-row:hover .go svg{opacity:1;transform:none}}
@media (hover:none){.mi-row .go svg{opacity:1;transform:none}}
.mi-row[aria-selected=true]{background:color-mix(in srgb,var(--accent) 14%,transparent)}
.mi-row[aria-selected=true] .go svg{opacity:1;transform:none;color:var(--accent)}
.mi-row:focus-visible{outline:2px solid var(--ink);outline-offset:-2px}`
},
{
  id:"filter-option", cat:"Press and hover", name:"Filter option highlight",
  use:"Picking filter values from a fixed list: loan grade, tenor, status, bank.",
  avoid:"Free-text search. Use a search field with suggestions instead.",
  trigger:"Pointer moves over an option, or arrow keys move through the list.",
  rules:["The option under the pointer is highlighted; only one option is highlighted at a time.","Arrow keys move the same highlight, so mouse and keyboard users see one cursor.","Highlight is not selection: highlight is a background tint, selection is a filled checkbox.","Click, Space or Enter toggles the highlighted option and the result count updates right away.","Each option shows how many items it will match."],
  feedback:"Instant background tint on the option being pointed at; checkbox fills on select; result count changes.",
  edge:["Options with 0 matches are dimmed, skip the highlight and cannot be selected.","Long lists: the highlighted option scrolls into view when moved by keyboard.","Pointer leaving the list keeps the last keyboard highlight, so focus is never lost."],
  timing:"Highlight --dur-instant, checkbox --dur-fast, --ease-out",
  a11y:"Essential. role=listbox with aria-multiselectable and aria-activedescendant for the highlight.",
  demo:`<div class="col wide"><span class="k">Loan grade</span><ul class="mi-opts" id="d-opts" role="listbox" aria-multiselectable="true" aria-label="Loan grade" tabindex="0"><li class="mi-opt" role="option" id="d-o1" aria-selected="false" data-n="12"><i class="ck"></i>Grade A<span class="n">12</span></li><li class="mi-opt" role="option" id="d-o2" aria-selected="true" data-n="27"><i class="ck"></i>Grade B<span class="n">27</span></li><li class="mi-opt" role="option" id="d-o3" aria-selected="false" data-n="18"><i class="ck"></i>Grade C<span class="n">18</span></li><li class="mi-opt" role="option" id="d-o4" aria-selected="false" aria-disabled="true" data-n="0"><i class="ck"></i>Grade D<span class="n">0</span></li></ul><p class="msg" id="d-optmsg" role="status">Showing 27 loans</p></div>`,
  css:`.mi-opts{margin:0;padding:4px;list-style:none;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.mi-opt{display:flex;align-items:center;gap:10px;min-height:40px;padding:0 10px;border-radius:7px;cursor:pointer;transition:background-color var(--dur-instant) var(--ease-out)}
.mi-opt.is-active{background:var(--well)}
.mi-opt .n{margin-left:auto;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
.mi-opt .ck{width:18px;height:18px;flex:none;border:1.5px solid var(--track);border-radius:5px;transition:background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out)}
.mi-opt[aria-selected=true] .ck{background:var(--accent);border-color:var(--accent);box-shadow:inset 0 0 0 3px var(--panel)}
.mi-opt[aria-disabled=true]{opacity:.45;cursor:default}
.mi-opts:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
},
{
  id:"loading-button", cat:"Buttons and actions", name:"Loading to success button",
  use:"Any action that waits on a server: pay, disburse, submit, top up.",
  avoid:"Instant local actions. Use plain press feedback instead.",
  trigger:"Tap on the button.",
  rules:["Lock the button the moment it is tapped to prevent double submit.","Keep the button width fixed so the layout does not jump.","Show success only after the server confirms.","Success holds 2s, then returns to idle or moves to the next screen.","Failure unlocks the button, says what happened and offers retry."],
  feedback:"Label swaps to spinner and 'Processing', then a check and 'Disbursed', or an error message.",
  edge:["Slow network: after 8s change the label to 'Still working…'.","User leaves the page mid-request: the result must still be shown when they return.","Timeout is not failure for money: show 'Checking status' and verify before allowing retry."],
  timing:"--dur-base for color change, --dur-spin per rotation",
  a11y:"Essential. Spinner slows under reduced motion; announce result in an aria-live region.",
  demo:`<div class="col"><button class="b pri mi-load" id="d-load" data-state="idle">Disburse Rp 50.000.000</button><label class="opt"><input type="checkbox" id="d-fail"> Simulate failure</label><p class="msg" id="d-loadmsg" role="status"></p></div>`,
  css:`.mi-load{min-width:15em;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:background-color var(--dur-base) var(--ease-out),color var(--dur-base) var(--ease-out)}
.mi-load[data-state=loading]{pointer-events:none;opacity:.85}
.mi-load[data-state=success]{background:var(--ok-bg);color:var(--ok);border-color:var(--ok)}
.mi-spin{width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"copy-to-clipboard", cat:"Buttons and actions", name:"Copy to clipboard",
  use:"Virtual account numbers, referral codes, transaction IDs, API keys.",
  avoid:"Long text people would rather select themselves.",
  trigger:"Tap on the copy icon.",
  rules:["Icon swaps to a check and a 'Copied' tip appears.","Reverts after 1.5s.","Copy the raw value without spaces or formatting."],
  feedback:"Icon morph plus a small tip near the button.",
  edge:["Clipboard blocked by the browser: show 'Select and copy' and highlight the text.","Repeated taps restart the 1.5s timer instead of stacking tips."],
  timing:"--dur-fast for swap, 1.5s hold",
  a11y:"Essential. Tip uses role=status so screen readers hear 'Copied'.",
  demo:`<div class="mi-copy"><span class="k">BCA virtual account</span><b>8808 0812 3456 7890</b><button class="mi-copyb" id="d-copy" aria-label="Copy virtual account number"><svg class="i1" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><svg class="i2" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><span class="mi-tip" role="status"></span></div>`,
  css:`.mi-copyb{position:relative;width:36px;height:36px}
.mi-copyb svg{position:absolute;inset:8px;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)}
.mi-copyb .i2{opacity:0;transform:scale(.5);stroke:var(--ok)}
.mi-copyb.is-done .i1{opacity:0;transform:scale(.5)}
.mi-copyb.is-done .i2{opacity:1;transform:none}
.mi-tip{opacity:0;transform:translateY(4px);transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)}
.mi-tip.is-on{opacity:1;transform:none}`
},
{
  id:"toggle-switch", cat:"Selection", name:"Toggle switch",
  use:"Settings that take effect immediately: auto-invest, notifications, biometric login.",
  avoid:"Choices that need a Save button. Use a checkbox there.",
  trigger:"Tap on the switch or its label.",
  rules:["Knob slides and track fills at the same time.","On pointer devices, hover shows a soft halo around the track.","While pressed, the knob stretches slightly toward where it will go.","State applies immediately (optimistic).","If the save fails, slide back and explain why."],
  feedback:"Knob position plus track color. Label text states the result.",
  edge:["Rapid toggling: send only the final state to the server.","Toggles with legal effect (consent) need confirmation, not just a switch."],
  timing:"--dur-base, --ease-move",
  a11y:"Essential. role=switch with aria-checked; color is never the only cue.",
  demo:`<div class="row"><button class="mi-switch" role="switch" aria-checked="false" id="d-sw" aria-labelledby="d-swl"><span></span></button><span id="d-swl">Auto-invest off</span></div>`,
  css:`.mi-switch{position:relative;width:48px;height:28px;padding:0;border:0;border-radius:14px;background:var(--track);cursor:pointer;transition:background-color var(--dur-base) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out)}
.mi-switch span{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:11px;background:#fff;transition:transform var(--dur-base) var(--ease-move),width var(--dur-fast) var(--ease-out)}
.mi-switch[aria-checked=true]{background:var(--accent)}
.mi-switch[aria-checked=true] span{transform:translateX(20px)}
@media (hover:hover){.mi-switch:hover{box-shadow:0 0 0 4px color-mix(in srgb,var(--track) 40%,transparent)}.mi-switch[aria-checked=true]:hover{box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 22%,transparent)}}
.mi-switch:active span{width:27px}
.mi-switch[aria-checked=true]:active span{transform:translateX(15px)}
.mi-switch:focus-visible{outline:2px solid var(--ink);outline-offset:2px}`
},
{
  id:"checkbox", cat:"Selection", name:"Checkbox draw",
  use:"Consent, terms agreement, multi-select lists.",
  avoid:"Single on/off settings that apply instantly. Use a switch.",
  trigger:"Tap on the box or its label.",
  rules:["Box fills, then the check mark draws from left to right.","Unchecking reverses quickly.","The whole label is the tap target."],
  feedback:"Fill plus drawn check.",
  edge:["Indeterminate state (some children selected) shows a dash, not a check.","Consent boxes start unchecked. A pre-ticked box is not clear consent under most data-protection laws, including Indonesia's PDP Law."],
  timing:"--dur-base, --ease-out",
  a11y:"Essential. Native input stays in the DOM for keyboard and screen readers.",
  demo:`<label class="mi-check"><input type="checkbox"><span class="box"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></span>I agree to the loan agreement</label>`,
  css:`.mi-check{display:inline-flex;align-items:center;gap:10px;cursor:pointer}
.mi-check input{position:absolute;opacity:0;width:1px;height:1px}
.mi-check .box{width:20px;height:20px;border:1.5px solid var(--track);border-radius:5px;display:grid;place-items:center;transition:background-color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out)}
.mi-check svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2.2;stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset var(--dur-base) var(--ease-out)}
.mi-check input:checked+.box{background:var(--accent);border-color:var(--accent)}
.mi-check input:checked+.box svg{stroke-dashoffset:0}
.mi-check input:focus-visible+.box{outline:2px solid var(--ink);outline-offset:2px}`
},
{
  id:"segmented-control", cat:"Selection", name:"Segmented control",
  use:"Switching views of the same data: 1M / 3M / 1Y, Active / Repaid, list / grid.",
  avoid:"More than 5 options, or options that go to different pages.",
  trigger:"Tap on an option.",
  rules:["The highlight slides from the old option to the new one.","Content below updates at the same time, without a page jump.","Only one option is selected at a time."],
  feedback:"Sliding highlight shows where you came from and where you are.",
  edge:["Labels of different widths: the highlight resizes as it moves.","Data still loading: keep the highlight on the new option and show a skeleton below."],
  timing:"--dur-base, --ease-move",
  a11y:"Essential. aria-pressed on each option; arrow keys move between them.",
  demo:`<div class="col"><div class="mi-seg" id="d-seg"><i class="mi-seg-ind"></i><button aria-pressed="true">1M</button><button aria-pressed="false">3M</button><button aria-pressed="false">6M</button><button aria-pressed="false">1Y</button></div><p class="msg" id="d-segout">Return this month: 1.04%</p></div>`,
  css:`.mi-seg{position:relative;display:inline-flex;padding:3px;border-radius:10px;background:var(--well)}
.mi-seg button{position:relative;z-index:1;min-width:52px;padding:8px 12px;border:0;background:none;font:inherit;cursor:pointer}
.mi-seg-ind{position:absolute;top:3px;bottom:3px;left:0;border-radius:8px;background:var(--panel);transition:transform var(--dur-base) var(--ease-move),width var(--dur-base) var(--ease-move)}`
},
{
  id:"toast", cat:"Enter and exit", name:"Toast slide-in",
  use:"Confirming a low-risk action that just happened: saved, copied, sent.",
  avoid:"Errors that need action, and anything about money failing. Use inline messages or a dialog.",
  trigger:"System, right after an action succeeds.",
  rules:["Slides up from the bottom edge and fades in.","Auto-dismisses after 4s; hovering or focusing pauses the timer.","Max one toast at a time; a new one replaces the old.","Offer Undo when the action is reversible."],
  feedback:"Bar enters from where it lives, then leaves the same way, faster.",
  edge:["Mobile keyboard open: place it above the keyboard.","Screen reader users must hear it: role=status, aria-live=polite."],
  timing:"Enter --dur-slow --ease-out, exit --dur-base --ease-in",
  a11y:"Essential feedback, but movement can drop to a fade.",
  demo:`<button class="b" id="d-toastb">Save draft</button><div class="mi-toast" id="d-toast" role="status" aria-live="polite"><span>Draft saved</span><button class="lnk" id="d-undo">Undo</button></div>`,
  css:`.mi-toast{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:10px;background:var(--ink);color:var(--panel);opacity:0;visibility:hidden;transform:translateY(calc(100% + 12px));transition:opacity var(--dur-base) var(--ease-in),transform var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base)}
.mi-toast.is-open{opacity:1;visibility:visible;transform:none;transition:opacity var(--dur-slow) var(--ease-out),transform var(--dur-slow) var(--ease-out),visibility 0s}`
},
{
  id:"bottom-sheet", cat:"Enter and exit", name:"Bottom sheet",
  use:"Picking from a short list on mobile: bank, tenor, payment method.",
  avoid:"Long forms or flows with several steps. Use a full screen.",
  trigger:"Tap on a field or button that opens choices.",
  rules:["Scrim fades in while the sheet slides up from the bottom.","Tap on the scrim, swipe down or Esc closes it.","Choosing an option closes it and fills the field."],
  feedback:"Sheet rises from the edge it belongs to; the page dims behind it.",
  edge:["Content taller than 80% of the screen: the sheet scrolls inside, the page does not.","Focus moves into the sheet and returns to the trigger on close."],
  timing:"Enter --dur-slow --ease-out, exit --dur-base --ease-in",
  a11y:"Essential context. Under reduced motion, fade instead of slide.",
  demo:`<div class="col"><button class="b" id="d-sheetb">Bank: <b id="d-bank">Choose</b></button></div><div class="mi-scrim" id="d-scrim"></div><div class="mi-sheet" id="d-sheet" role="dialog" aria-label="Choose bank"><i class="grab"></i><button data-bank="BCA">BCA</button><button data-bank="BNI">BNI</button><button data-bank="Mandiri">Mandiri</button></div>`,
  css:`.mi-scrim{position:absolute;inset:0;background:rgba(10,12,14,.45);opacity:0;pointer-events:none;transition:opacity var(--dur-base) var(--ease-in)}
.mi-sheet{position:absolute;left:0;right:0;bottom:0;padding:8px 12px 12px;border-radius:16px 16px 0 0;background:var(--panel);transform:translateY(100%);transition:transform var(--dur-base) var(--ease-in)}
.mi-scrim.is-open{opacity:1;pointer-events:auto;transition:opacity var(--dur-slow) var(--ease-out)}
.mi-sheet.is-open{transform:none;transition:transform var(--dur-slow) var(--ease-out)}`
},
{
  id:"dropdown-menu", cat:"Enter and exit", name:"Dropdown menu",
  use:"Sort, filter and overflow menus attached to a button.",
  avoid:"Primary navigation on mobile. Use a sheet.",
  trigger:"Tap on the menu button.",
  rules:["Grows from the button's corner: scale 0.96 to 1 plus fade.","Closes on choice, outside tap or Esc.","Closing is almost instant."],
  feedback:"Menu appears attached to the thing that opened it.",
  edge:["Near the screen bottom: open upward and set the origin to bottom.","Opening a second menu closes the first without both animating."],
  timing:"Enter --dur-fast --ease-out, exit --dur-instant --ease-in",
  a11y:"Essential. aria-expanded on the button; arrow keys inside the menu.",
  demo:`<div class="mi-menuwrap"><button class="b" id="d-menub" aria-expanded="false" aria-haspopup="menu">Sort: <b id="d-sort">Newest</b></button><div class="mi-menu" id="d-menu" role="menu"><button role="menuitem">Newest</button><button role="menuitem">Highest return</button><button role="menuitem">Shortest tenor</button></div></div>`,
  css:`.mi-menu{position:absolute;top:calc(100% + 6px);left:0;min-width:180px;padding:4px;border:1px solid var(--line);border-radius:10px;background:var(--panel);transform-origin:top left;opacity:0;visibility:hidden;transform:scale(.96) translateY(-4px);transition:opacity var(--dur-instant) var(--ease-in),transform var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant)}
.mi-menu.is-open{opacity:1;visibility:visible;transform:none;transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out),visibility 0s}`
},
{
  id:"accordion", cat:"Enter and exit", name:"Accordion expand",
  use:"FAQs, fee breakdowns, optional detail under a summary.",
  avoid:"Content most people need. Show it open.",
  trigger:"Tap on the header row.",
  rules:["Height grows to fit content; chevron rotates 180°.","Content below is pushed down smoothly, not snapped.","Several sections can be open unless the design says one at a time."],
  feedback:"Panel unfolds from the header; chevron shows open or closed.",
  edge:["Very long content: cap the animation; it should not take longer than --dur-slow.","Deep links to an answer open that section on load without animating."],
  timing:"--dur-base, --ease-move",
  a11y:"Essential. aria-expanded on the header button.",
  demo:`<div class="mi-acc"><button class="mi-acc-h" aria-expanded="false" id="d-acc">How is the platform fee calculated?<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><div class="mi-acc-b"><div><p>1% of each repayment you receive, taken before it reaches your account. No fee on principal you have not yet received.</p></div></div></div>`,
  css:`.mi-acc-h svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;transition:transform var(--dur-base) var(--ease-move)}
.mi-acc-h[aria-expanded=true] svg{transform:rotate(180deg)}
.mi-acc-b{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--dur-base) var(--ease-move)}
.mi-acc-b>div{overflow:hidden}
.mi-acc-h[aria-expanded=true]+.mi-acc-b{grid-template-rows:1fr}`
},
{
  id:"confirmation-dialog", cat:"Enter and exit", name:"Confirmation dialog",
  use:"Destructive or costly actions: cancel funding, withdraw all, delete account.",
  avoid:"Routine confirmations. Too many dialogs train people to click through.",
  trigger:"Tap on a destructive action.",
  rules:["Scrim fades; dialog fades in while scaling from 0.96 to 1.","Buttons name the outcome ('Cancel funding'), not 'OK'.","The safe option is the default focus."],
  feedback:"Page dims; dialog appears in place, not from an edge.",
  edge:["Esc and scrim tap equal the safe option.","Action fails after confirm: keep the dialog open with the error inside."],
  timing:"Enter --dur-base --ease-out, exit --dur-fast --ease-in",
  a11y:"Essential. role=alertdialog, focus trapped inside.",
  demo:`<button class="b danger" id="d-modb">Cancel funding</button><div class="mi-modal" id="d-mod"><div class="mi-dialog" role="alertdialog" aria-labelledby="d-modt"><b id="d-modt">Cancel this funding?</b><p>Rp 10.000.000 goes back to your balance within 1 working day.</p><div class="row end"><button class="b" data-close>Keep funding</button><button class="b danger" data-close>Cancel funding</button></div></div></div>`,
  css:`.mi-modal{position:absolute;inset:0;display:grid;place-items:center;padding:12px;background:rgba(10,12,14,.45);opacity:0;visibility:hidden;transition:opacity var(--dur-fast) var(--ease-in),visibility 0s linear var(--dur-fast)}
.mi-dialog{max-width:320px;padding:16px;border-radius:12px;background:var(--panel);transform:scale(.96);transition:transform var(--dur-fast) var(--ease-in)}
.mi-modal.is-open{opacity:1;visibility:visible;transition:opacity var(--dur-base) var(--ease-out),visibility 0s}
.mi-modal.is-open .mi-dialog{transform:none;transition:transform var(--dur-base) var(--ease-out)}`
},
{
  id:"inline-validation", cat:"Forms", name:"Inline validation",
  use:"Fields with a format rule: NIK, phone, email, account number.",
  avoid:"Validating on every keystroke. For live checks while typing, use Validate when typing stops.",
  trigger:"Leaving the field (blur) or tapping submit.",
  rules:["Validate on blur and submit, not on every keystroke.","Error: border turns red, message appears under the field, a short shake on submit.","Clear the error as soon as the person edits.","Valid: show a quiet check."],
  feedback:"Red border plus a message that says how to fix it. Shake only draws the eye.",
  edge:["Paste with spaces or dashes: strip them before validating.","Server-side check (NIK already registered) shows the same way, after a short wait."],
  timing:"Shake --dur-slow --ease-move",
  a11y:"Message essential; shake removed under reduced motion. aria-invalid and aria-describedby on the input.",
  demo:`<div class="col"><label class="lab" for="d-nik">NIK</label><input class="in mi-field" id="d-nik" inputmode="numeric" placeholder="16 digits from your KTP" aria-describedby="d-nikmsg"><div class="row"><button class="b pri" id="d-nikb">Continue</button><span class="msg" id="d-nikmsg"></span></div></div>`,
  css:`.mi-field{transition:border-color var(--dur-fast) var(--ease-out)}
.mi-field[aria-invalid=true]{border-color:var(--err)}
.mi-shake{animation:mi-shake var(--dur-slow) var(--ease-move)}
@keyframes mi-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}`
},
{
  id:"floating-label", cat:"Forms", name:"Floating label",
  use:"Dense forms where space is tight but labels must stay visible.",
  avoid:"Long labels that would not fit when shrunk.",
  trigger:"Focus on the field, or the field has a value.",
  rules:["Label sits inside the field like a placeholder, then moves up and shrinks on focus.","Label stays up while there is a value.","Never use a placeholder alone as the label."],
  feedback:"Label moves to make room for typing, so context is never lost.",
  edge:["Browser autofill: style :autofill the same as filled.","Error state turns the label red too."],
  timing:"--dur-fast, --ease-out",
  a11y:"Essential label stays in the DOM and linked with for/id.",
  demo:`<div class="mi-float"><input id="d-fl" placeholder=" " autocomplete="off"><label for="d-fl">Full name as on KTP</label></div>`,
  css:`.mi-float{position:relative;width:min(280px,100%)}
.mi-float input{width:100%;height:52px;padding:20px 12px 6px;border:1px solid var(--line);border-radius:8px;font:inherit;background:var(--panel);color:var(--ink)}
.mi-float label{position:absolute;left:12px;top:16px;color:var(--muted);transform-origin:left top;pointer-events:none;transition:transform var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)}
.mi-float input:focus+label,.mi-float input:not(:placeholder-shown)+label{transform:translateY(-9px) scale(.78);color:var(--ink)}`
},
{
  id:"validate-on-pause", cat:"Forms", name:"Validate when typing stops",
  use:"Checks people want before moving on: bank account name lookup, referral code, NIK already registered.",
  avoid:"Simple format rules that can wait for blur, and paid lookups fired on every pause without a rate limit.",
  trigger:"No keystroke for 700ms, a paste, or leaving the field.",
  rules:["Reward early, punish late: confirm the moment the value is valid; show an error only when more typing cannot fix it, or on blur.","While the value is still too short, show a neutral hint ('3 more digits'), not a red error.","Any new keystroke clears the error and cancels the check in flight.","Remote checks show 'Checking account' inline and never block typing."],
  feedback:"The line under the field moves from hint to checking to result. The border turns red only for real errors.",
  edge:["An older response arriving after a newer one is ignored (track a request id).","Pasting a full value checks at once, no waiting.","Lookup service down: say so, let people continue, and check again on submit."],
  timing:"Debounce 700ms; message change --dur-fast",
  a11y:"Essential. Message in an aria-live=polite region; aria-invalid only while an error shows.",
  demo:`<div class="col"><label class="lab" for="d-acct">BCA account number</label><input class="in mi-field" id="d-acct" inputmode="numeric" autocomplete="off" placeholder="10 digits" aria-describedby="d-acctm"><p class="mi-vmsg" id="d-acctm" role="status" data-st=""></p><span class="note">Type 0000000000 to see a not-found result.</span></div>`,
  css:`.mi-vmsg{display:flex;align-items:center;gap:6px;min-height:1.5em;margin:0;font-size:14px;color:var(--muted);transition:color var(--dur-fast) var(--ease-out)}
.mi-vmsg[data-st=err]{color:var(--err)}
.mi-vmsg[data-st=ok]{color:var(--ok)}
.mi-field{transition:border-color var(--dur-fast) var(--ease-out)}
.mi-field[aria-invalid=true]{border-color:var(--err)}
.mi-spin{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"otp-input", cat:"Forms", name:"OTP code input",
  use:"One-time codes from SMS, WhatsApp or email: login, transaction approval, changing a bank account.",
  avoid:"PINs people chose themselves (use a masked PIN pad), and codes longer than 8 characters.",
  trigger:"Screen opens with focus on the code field.",
  rules:["One real input with autocomplete=one-time-code, drawn as 6 boxes, so SMS autofill and paste just work.","The box for the next digit is highlighted; each digit pops in lightly.","The 6th digit submits on its own, no button.","Wrong code: boxes turn red, shake and clear, with tries left in the message.","Resend stays disabled behind a 30s countdown, then becomes a link."],
  feedback:"Highlight shows where the next digit goes. Color and message give the result.",
  edge:["Pasted '123 456' or '123-456': keep the digits only.","Out of tries: lock the field and point to Resend.","Expired code says 'Code expired', not 'Wrong code'.","Leaving the app to read the SMS keeps typed digits when people return."],
  timing:"Digit pop --dur-fast --ease-spring; shake --dur-slow",
  a11y:"One input and one label, so screen readers hear one field, not six. Pop and shake off under reduced motion.",
  demo:`<div class="col"><span class="k">Code sent to WhatsApp +62 812-••••-7890</span><div class="mi-otp" id="d-otp" data-st=""><input id="d-otpi" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="6-digit code" aria-describedby="d-otpm"><span></span><span></span><span></span><span></span><span></span><span></span></div><p class="msg" id="d-otpm" role="status">Demo code: 123456</p><button class="lnk" id="d-otpr">Resend code</button></div>`,
  css:`.mi-otp{position:relative;display:grid;grid-template-columns:repeat(6,minmax(0,44px));gap:8px;width:min(304px,100%)}
.mi-otp input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;cursor:text}
.mi-otp span{height:52px;display:grid;place-items:center;border:1px solid var(--line);border-radius:8px;background:var(--panel);font-size:22px;font-weight:500;transition:border-color var(--dur-fast) var(--ease-out),background-color var(--dur-fast) var(--ease-out)}
.mi-otp span.is-cur{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.mi-otp span.is-fill{animation:mi-in var(--dur-fast) var(--ease-spring)}
@keyframes mi-in{from{transform:scale(.8)}}
.mi-otp[data-st=err] span{border-color:var(--err)}
.mi-otp[data-st=ok] span{border-color:var(--ok);background:var(--ok-bg)}
.mi-otp.mi-shake{animation:mi-shake var(--dur-slow) var(--ease-move)}
@keyframes mi-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.mi-spin{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"amount-input", cat:"Forms", name:"Amount input formatting",
  use:"Any Rupiah amount people type: top up, funding, withdrawal, loan amount.",
  avoid:"Account numbers, phone numbers and IDs. Separators there cause copy mistakes.",
  trigger:"Every keystroke, and taps on quick-pick chips.",
  rules:["Group thousands with dots as people type and keep the caret where it was.","Store the raw number; dots are for display only.","Large type, a fixed Rp prefix and the numeric keypad on mobile.","Hard limits (over balance) show at once because more typing cannot fix them. Minimums wait for blur.","Offer chips for common amounts and Max."],
  feedback:"1000000 reads as 1.000.000 while typing, and the helper line repeats the full amount.",
  edge:["Leading zeros are dropped.","Pasted 'Rp 1.500.000,00' keeps the digits before the comma.","Max is the balance minus any fee, not the raw balance."],
  timing:"Formatting is instant; border color --dur-fast",
  a11y:"Essential. Visible label, inputmode=numeric, errors linked with aria-describedby.",
  demo:`<div class="col"><label class="lab" for="d-amt">Funding amount</label><div class="mi-money"><span>Rp</span><input id="d-amt" inputmode="numeric" autocomplete="off" placeholder="0" aria-describedby="d-amtm"></div><div class="row"><button class="b" data-amt="1000000">1 jt</button><button class="b" data-amt="5000000">5 jt</button><button class="b" data-amt="max">Max</button></div><p class="msg" id="d-amtm" role="status">Min Rp 100.000 · Balance Rp 125.400.000</p></div>`,
  css:`.mi-money{display:flex;align-items:center;gap:8px;width:100%;height:56px;padding:0 14px;border:1px solid var(--line);border-radius:8px;background:var(--panel);transition:border-color var(--dur-fast) var(--ease-out)}
.mi-money:focus-within{border-color:var(--ink)}
.mi-money:has(input[aria-invalid=true]){border-color:var(--err)}
.mi-money span{color:var(--muted);font-size:20px}
.mi-money input{flex:1;width:100%;border:0;outline:0;background:none;color:var(--ink);font:inherit;font-size:26px;font-weight:500;font-variant-numeric:tabular-nums}`
},
{
  id:"skeleton-loader", cat:"Loading and progress", name:"Skeleton loader",
  use:"Lists, cards and dashboards loading for more than ~300ms.",
  avoid:"Loads under 300ms (it only flashes) and actions on a single button.",
  trigger:"System, data requested.",
  rules:["Wait 300ms before showing the skeleton.","Skeleton matches the real layout: same rows, same sizes.","Real content fades in over the skeleton, it does not jump."],
  feedback:"Gentle pulse says 'content is coming, and it will look like this'.",
  edge:["Load fails: replace skeleton with an error and retry, never an endless pulse.","Empty result: show the empty state, not a skeleton."],
  timing:"Pulse 1.35s loop, content fade --dur-base",
  a11y:"Essential. aria-busy=true on the container while loading.",
  demo:`<div class="col"><div class="list" id="d-skel" aria-busy="false"></div><button class="b" id="d-skelb">Reload</button></div>`,
  css:`.mi-skel{height:12px;border-radius:6px;background:var(--well);animation:mi-pulse calc(var(--dur-slower) * 3) ease-in-out infinite}
@keyframes mi-pulse{50%{opacity:.45}}
.mi-fade-in{animation:mi-fade var(--dur-base) var(--ease-out)}
@keyframes mi-fade{from{opacity:0}}`
},
{
  id:"progress-bar", cat:"Loading and progress", name:"Progress bar",
  use:"Uploads, multi-step processes, anything with a known percentage.",
  avoid:"Unknown duration. Use the indeterminate version or a spinner.",
  trigger:"System, while a task runs.",
  rules:["Bar width follows real progress, eased between updates.","Never go backward.","At 100% show the result, then hide the bar."],
  feedback:"Bar fills plus a percentage; ends with a clear done state.",
  edge:["Stuck at one value for 10s: add 'This is taking longer than usual'.","Failure: bar turns red and offers retry."],
  timing:"--dur-slow --ease-move per update",
  a11y:"Essential. role=progressbar with aria-valuenow.",
  demo:`<div class="col"><div class="row sb"><span>KTP photo.jpg</span><span class="num" id="d-pct">0%</span></div><div class="mi-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="d-bar"><i></i></div><button class="b" id="d-progb">Upload</button></div>`,
  css:`.mi-bar{height:6px;border-radius:3px;background:var(--well);overflow:hidden}
.mi-bar i{display:block;height:100%;width:0;background:var(--accent);transition:width var(--dur-slow) var(--ease-move)}
.mi-bar.is-done i{background:var(--ok)}
.mi-bar.is-indet i{width:40%;animation:mi-indet 1.2s var(--ease-move) infinite}
@keyframes mi-indet{from{transform:translateX(-100%)}to{transform:translateX(250%)}}`
},
{
  id:"number-count-up", cat:"Loading and progress", name:"Number count-up",
  use:"A balance or total changing because of something that just happened: repayment received, top-up done.",
  avoid:"First page load (it looks like a slot machine), and numbers people must read exactly while they change.",
  trigger:"System, the value changes while on screen.",
  rules:["Count from old to new value with ease-out.","A delta chip (+Rp 2.350.000) appears and fades.","The final number is exact."],
  feedback:"The movement draws the eye to what changed and by how much.",
  edge:["Value changes again mid-count: continue from the current shown value.","Tab in background: jump straight to the final value."],
  timing:"--dur-count, ease-out",
  a11y:"Under reduced motion show the final value. Announce only the final value.",
  demo:`<div class="col"><span class="k">Available balance</span><b class="big num" id="d-bal" aria-live="polite">Rp 125.400.000</b><div class="row"><button class="b" id="d-balb">Receive repayment</button><span class="mi-delta num" id="d-delta"></span></div></div>`,
  css:`.mi-delta{color:var(--ok);opacity:0}
.mi-delta.is-on{animation:mi-rise calc(var(--dur-slower) * 3) var(--ease-out)}
@keyframes mi-rise{0%{opacity:0;transform:translateY(6px)}20%,70%{opacity:1;transform:none}100%{opacity:0}}`
},
{
  id:"save-to-watchlist", cat:"Reactions and status", name:"Save to watchlist",
  use:"Bookmark, favourite, watchlist, like.",
  avoid:"Serious actions. Bounce makes things feel playful.",
  trigger:"Tap on the icon.",
  rules:["Icon fills and pops with a slight overshoot.","Count updates at the same time.","Undo by tapping again; no pop on the way out."],
  feedback:"Pop plus fill makes a small reward for a small action.",
  edge:["Server fails: unfill and show a toast.","Double tap: treat as one toggle, not two."],
  timing:"--dur-slow --ease-spring",
  a11y:"Pop removed under reduced motion; aria-pressed carries the state.",
  demo:`<div class="row"><button class="mi-like" id="d-like" aria-pressed="false" aria-label="Save to watchlist"><svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg></button><span class="num" id="d-likec">38 lenders watching</span></div>`,
  css:`.mi-like{width:44px;height:44px;border:0;background:none;cursor:pointer;color:var(--muted)}
.mi-like svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round}
.mi-like.is-on{color:var(--accent)}
.mi-like.is-on svg{fill:currentColor;animation:mi-pop var(--dur-slow) var(--ease-spring)}
@keyframes mi-pop{0%{transform:scale(.7)}100%{transform:scale(1)}}`
},
{
  id:"badge-bump", cat:"Reactions and status", name:"Badge bump",
  use:"Unread counts on notifications, inbox, cart.",
  avoid:"Counts that change every second. It becomes noise.",
  trigger:"System, the count goes up.",
  rules:["Badge scales up briefly and settles.","Only bump on increase, never on decrease.","Above 99 show 99+."],
  feedback:"Bump catches the eye without a sound or banner.",
  edge:["Several new items at once: one bump, not one per item.","Count reaches 0: badge fades out."],
  timing:"--dur-slow --ease-spring",
  a11y:"Bump removed under reduced motion; label says 'Notifications, 3 unread'.",
  demo:`<div class="row"><span class="bell" aria-label="Notifications"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/></svg><span class="mi-badge num" id="d-badge">2</span></span><button class="b" id="d-badgeb">New notification</button></div>`,
  css:`.mi-badge{position:absolute;top:-4px;right:-6px;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:var(--accent);color:#fff;font-size:12px;line-height:20px;text-align:center}
.mi-badge.is-bump{animation:mi-bump var(--dur-slow) var(--ease-spring)}
@keyframes mi-bump{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}`
},
{
  id:"pull-to-refresh", cat:"Gestures", name:"Pull to refresh",
  use:"Mobile feeds and lists where new items arrive: transactions, notifications, loan marketplace. Apps have no browser refresh button.",
  avoid:"Desktop web, screens without a list at the top, and data that already updates live. Never the only way to refresh.",
  trigger:"Drag down while the list is scrolled to the very top.",
  rules:["Starts only at scroll position 0; anywhere else it is a normal scroll.","Content follows the finger at half speed and stops at 96px.","The arrow turns with the pull and switches to the accent color at the 64px threshold.","Released past the threshold, the indicator stays and spins until data returns. Released before it, everything springs back.","New items fade in at the top and the status reads 'Updated just now'."],
  feedback:"Pull distance, arrow rotation and the color change tell people how far is enough before they let go.",
  edge:["Refresh fails: spring back, keep the old data, say 'Couldn't refresh. Pull to try again.'","Pulling again while refreshing does nothing.","Mobile browsers have their own pull to refresh: set overscroll-behavior-y:contain on the list.","Fast responses still show the spinner for at least 400ms so the gesture feels answered."],
  timing:"No easing while pulling; spring back --dur-slow --ease-out; spinner --dur-spin",
  a11y:"A gesture alone is not accessible: keep a Refresh button or auto-refresh. aria-busy on the list while loading.",
  demo:`<div class="col"><div class="mi-ptr phone" id="d-ptr"><div class="mi-ptr-ind" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg></div><div class="mi-ptr-list list" id="d-ptrl" aria-busy="false"></div></div><div class="row sb"><span class="msg" id="d-ptrs" role="status">Pull down · updated 5 min ago</span><button class="lnk" id="d-ptrb">Refresh</button></div></div>`,
  css:`.mi-ptr{position:relative;overflow-y:auto;overscroll-behavior-y:contain}
.mi-ptr-list{transition:transform var(--dur-slow) var(--ease-out)}
.mi-ptr-ind{position:absolute;top:0;left:50%;width:36px;height:36px;display:grid;place-items:center;border:1px solid var(--line);border-radius:50%;background:var(--panel);opacity:0;transform:translate(-50%,-44px);transition:transform var(--dur-slow) var(--ease-out),opacity var(--dur-slow) var(--ease-out)}
.mi-ptr-ind svg{width:18px;height:18px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round}
.mi-ptr-ind.is-ready svg,.mi-ptr-ind.is-busy svg{stroke:var(--accent)}
.mi-ptr-ind.is-busy svg{animation:mi-rot var(--dur-spin) linear infinite}
.mi-ptr.is-drag .mi-ptr-list,.mi-ptr.is-drag .mi-ptr-ind{transition:none}
.mi-ptr-new{animation:mi-fade var(--dur-base) var(--ease-out)}
@keyframes mi-fade{from{opacity:0}}
@keyframes mi-rot{to{transform:rotate(360deg)}}`
},
{
  id:"drag-to-reorder", cat:"Gestures", name:"Drag to reorder",
  use:"Lists people order themselves: task queues, watchlists, saved bank accounts, dashboard widgets.",
  avoid:"Lists ordered by data (date, amount, risk). Give a sort menu instead. Long lists without search.",
  trigger:"Press and drag the grip handle.",
  rules:["On touch only the grip starts a drag, so the rest of the row still scrolls the list.","The held row lifts (scale 1.02 and a shadow) and follows the pointer with no easing.","Other rows slide aside to open the gap where it will land.","On release the row settles into the gap and the new order saves.","Keyboard: focus the grip and use the arrow keys to move one place."],
  feedback:"The lift says 'you are holding it'; the moving gap says 'it will land here'.",
  edge:["Dragging near the top or bottom of a scrolling list auto-scrolls it.","Save fails: the row animates back to its old place with a message.","Dropped outside the list: cancel and return to the start.","Rows with different heights: shift by each row's own height."],
  timing:"Lift --dur-fast; neighbours --dur-base --ease-move; settle --dur-base --ease-out",
  a11y:"Dragging needs a non-drag alternative (WCAG 2.5.7): arrow keys or Move up/Move down in a menu. Announce the new position.",
  demo:`<div class="col"><ol class="mi-sort" id="d-ro"></ol><p class="msg" id="d-ros" role="status">Drag a grip, or focus it and press the arrow keys.</p></div>`,
  css:`.mi-sort{display:flex;flex-direction:column;gap:8px;width:min(320px,100%);margin:0;padding:0;list-style:none}
.mi-sort li{display:grid;grid-template-columns:20px minmax(0,1fr) 36px;align-items:center;gap:8px;height:48px;padding:0 4px 0 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);transition:transform var(--dur-base) var(--ease-move)}
.mi-sort li.is-lift{position:relative;z-index:2;box-shadow:0 8px 24px rgba(10,12,14,.18);transition:box-shadow var(--dur-fast) var(--ease-out)}
.mi-sort li.is-settle{box-shadow:none;transition:transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base) var(--ease-out)}
.mi-sort.no-tr li{transition:none}
.mi-grip{width:36px;height:40px;display:grid;place-items:center;border:0;border-radius:6px;background:none;color:var(--muted);cursor:grab;touch-action:none}
.mi-grip:focus-visible{outline:2px solid var(--accent)}`
},
{
  id:"swipe-actions", cat:"Gestures", name:"Swipe to reveal actions",
  use:"One quick action on mobile list rows: archive a notification, mark as read, remove from watchlist.",
  avoid:"The only path to an action, anything that moves money, and desktop.",
  trigger:"Horizontal swipe left on a row.",
  rules:["The row follows the finger sideways; vertical movement scrolls the list instead.","Released past half the action width, it snaps open; before that, it snaps closed.","One row open at a time; touching another row closes it.","Tapping the action collapses the row and offers Undo."],
  feedback:"The action appears behind the row as it slides, so people see what they are about to do.",
  edge:["Pulling past the action adds resistance instead of showing empty space.","Action fails: the row slides back and a toast explains.","Right-to-left languages swipe the other way."],
  timing:"No easing while dragging; snap --dur-base --ease-out; collapse --dur-base --ease-in",
  a11y:"Every swipe action must also work without a swipe: a menu, long press or the detail screen. Focusing the action reveals it.",
  demo:`<div class="col"><div class="list" id="d-swp"></div><p class="msg" id="d-swps" role="status">Swipe a row left. With a mouse, drag it.</p></div>`,
  css:`.mi-swipe{display:grid;grid-template-rows:1fr;transition:grid-template-rows var(--dur-base) var(--ease-in),opacity var(--dur-base) var(--ease-in)}
.mi-swipe>div{position:relative;min-height:0;overflow:hidden;border-radius:10px}
.mi-swipe .act{position:absolute;top:0;right:0;bottom:0;width:88px;border:0;background:var(--ink);color:var(--panel);font:inherit;font-size:14px;cursor:pointer}
.mi-swipe .fg{position:relative;display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--panel);touch-action:pan-y;user-select:none;cursor:grab;transition:transform var(--dur-base) var(--ease-out)}
.mi-swipe .fg.is-drag{transition:none}
.mi-swipe.is-gone{grid-template-rows:0fr;opacity:0}`
}
];

function specMd(p){
  return `### ${p.name}

- **Category:** ${p.cat}
- **Use for:** ${p.use}
- **Avoid:** ${p.avoid}
- **Trigger:** ${p.trigger}
- **Feedback:** ${p.feedback}
- **Timing:** \`${p.timing}\`
- **Reduced motion:** ${p.a11y}

**Rules**

${p.rules.map((r,i)=>(i+1)+". "+r).join("\n")}

**Edge cases**

${p.edge.map(r=>"- "+r).join("\n")}`;
}

if (typeof module !== "undefined") module.exports = { TOKENS_CSS, RULES, PATTERNS, specMd };
