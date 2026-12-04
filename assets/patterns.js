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
  :root{--dur-fast:1ms;--dur-base:1ms;--dur-slow:1ms;--dur-slower:1ms;--dur-count:1ms;--dur-spin:1400ms}
  .mi-shake,.mi-like.is-on svg,.mi-badge.is-bump,.mi-otp span.is-fill,.mi-ptr-new{animation:none}
}`;

const RULES = [
  ["Every animation answers a question", "What happened, where did it go, or is it working. If removing it loses nothing, remove it."],
  ["Exit faster than enter", "Entering uses ease-out at full duration. Leaving uses ease-in at about 70% of that."],
  ["Distance sets duration", "A button press is 100ms. A sheet crossing the screen is 300ms. Nothing goes past 500ms, except the spinner loop and the number count-up."],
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
  demo:`<div class="tile mi-lift" tabindex="0"><b>Loan LN-1042</b><span>12.5% p.a. · 6 months · Grade B</span></div>`,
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
  demo:`<div class="col wide"><table class="mi-table" id="d-rows"><thead><tr><th>Loan</th><th>Rate</th><th>Tenor</th><th></th></tr></thead><tbody><tr class="mi-row" tabindex="0" aria-selected="false"><td>LN-1042</td><td class="num">12.5%</td><td>6 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr><tr class="mi-row" tabindex="0" aria-selected="false"><td>LN-1043</td><td class="num">14.0%</td><td>12 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr><tr class="mi-row" tabindex="0" aria-selected="false"><td>LN-1047</td><td class="num">11.2%</td><td>3 mo</td><td class="go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></td></tr></tbody></table><p class="msg" id="d-rowmsg" role="status">Hover a row, then click to select it.</p></div>`,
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
  id:"balance-hide", cat:"Buttons and actions", name:"Show and hide balance",
  use:"Money people may not want seen over their shoulder: wallet balance, total funded, outstanding loan.",
  avoid:"Amounts people must check before they act, like the total on a payment screen. Hiding those causes mistakes.",
  trigger:"Tap on the eye button next to the balance.",
  rules:["One button hides or shows every amount on the screen, not only the one next to it.","Digits crossfade to a fixed mask of six dots, so the mask does not reveal how long the number is.","The amount keeps its width while it swaps, so nothing around it moves.","The eye icon swaps on the same beat as the digits.","The choice is remembered on this device and applied before the screen first shows, without animation.","Showing a hidden balance never triggers a count-up. The number did not change; it was only hidden."],
  feedback:"The eye icon and the dots both show the current state, and the button stays in place so a second tap undoes the first.",
  edge:["A hidden balance stays hidden in screenshots and in the app switcher preview.","Signing in on a new device uses the product default, never a choice remembered from another device.","Screen readers must not read a hidden value: hide it with visibility, not opacity alone, and give the mask a text label such as 'Balance hidden'."],
  timing:"--dur-fast, --ease-move",
  a11y:"Essential. A button with aria-pressed and a fixed label ('Hide balances'). Under reduced motion the swap is instant.",
  demo:`<div class="mi-wallet" id="d-wal"><div class="row sb"><span class="k">Available balance</span><button type="button" class="mi-eye" id="d-eye" aria-pressed="false" aria-label="Hide balances"><svg class="i1" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12c2.2-4.2 5.6-6.5 9.5-6.5s7.3 2.3 9.5 6.5c-2.2 4.2-5.6 6.5-9.5 6.5S4.7 16.2 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg><svg class="i2" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12c.77-1.47 1.69-2.71 2.72-3.69M9.73 5.77c.73-.18 1.49-.27 2.27-.27 3.9 0 7.3 2.3 9.5 6.5M21.5 12c-.77 1.47-1.69 2.71-2.72 3.69M14.27 18.23c-.73.18-1.49.27-2.27.27-3.9 0-7.3-2.3-9.5-6.5M12.52 14.95A3 3 0 0 1 9.05 11.48M11.48 9.05A3 3 0 0 1 14.95 12.52M4 4l16 16"/></svg></button></div><b class="mi-amt big num"><span class="v">Rp 125.400.000</span><span class="m"><span aria-hidden="true">Rp ••••••</span><span class="sr">Balance hidden</span></span></b><div class="row sb"><span class="k">Outstanding funding</span><b class="mi-amt num"><span class="v">Rp 48.250.000</span><span class="m"><span aria-hidden="true">Rp ••••••</span><span class="sr">Balance hidden</span></span></b></div></div>`,
  css:`.mi-wallet{display:flex;flex-direction:column;gap:6px;width:min(300px,100%);padding:14px 16px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}
.mi-wallet.no-tr *{transition:none}
.mi-eye{position:relative;width:44px;height:44px;margin:-10px -10px -10px 0;padding:0;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer}
.mi-eye svg{position:absolute;left:10px;top:10px;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:opacity var(--dur-fast) var(--ease-move),transform var(--dur-fast) var(--ease-move)}
.mi-eye .i2,.mi-wallet.is-masked .mi-eye .i1{opacity:0;transform:scale(.8)}
.mi-wallet.is-masked .mi-eye .i2{opacity:1;transform:none}
.mi-eye:focus-visible{outline:2px solid var(--ink)}
@media (hover:hover){.mi-eye:hover{color:var(--ink)}}
.mi-amt{position:relative;display:inline-grid}
.mi-amt>span{grid-area:1/1}
.mi-amt .v{transition:opacity var(--dur-fast) var(--ease-move),visibility 0s}
.mi-amt .m{opacity:0;visibility:hidden;transition:opacity var(--dur-fast) var(--ease-move),visibility 0s linear var(--dur-fast)}
.mi-wallet.is-masked .v{opacity:0;visibility:hidden;transition:opacity var(--dur-fast) var(--ease-move),visibility 0s linear var(--dur-fast)}
.mi-wallet.is-masked .m{opacity:1;visibility:visible;transition:opacity var(--dur-fast) var(--ease-move),visibility 0s}
.mi-amt .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`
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
  demo:`<div class="col"><button class="b" id="d-sheetb">Bank: <b id="d-bank">Choose</b></button></div><div class="mi-scrim" id="d-scrim"></div><div class="mi-sheet" id="d-sheet" role="dialog" aria-modal="true" aria-label="Choose bank"><i class="grab"></i><button data-bank="BCA">BCA</button><button data-bank="BNI">BNI</button><button data-bank="Mandiri">Mandiri</button></div>`,
  css:`.mi-scrim{position:absolute;inset:0;background:rgba(10,12,14,.45);opacity:0;pointer-events:none;transition:opacity var(--dur-base) var(--ease-in)}
.mi-sheet{position:absolute;left:0;right:0;bottom:0;padding:8px 12px 12px;border-radius:16px 16px 0 0;background:var(--panel);visibility:hidden;transform:translateY(100%);transition:transform var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base)}
.mi-scrim.is-open{opacity:1;pointer-events:auto;transition:opacity var(--dur-slow) var(--ease-out)}
.mi-sheet.is-open{visibility:visible;transform:none;transition:transform var(--dur-slow) var(--ease-out),visibility 0s}`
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
  demo:`<button class="b danger" id="d-modb">Cancel funding</button><div class="mi-modal" id="d-mod"><div class="mi-dialog" role="alertdialog" aria-modal="true" aria-labelledby="d-modt"><b id="d-modt">Cancel this funding?</b><p>Rp 10.000.000 goes back to your balance within 1 working day.</p><div class="row end"><button class="b" data-close>Keep funding</button><button class="b danger" data-close>Cancel funding</button></div></div></div>`,
  css:`.mi-modal{position:absolute;inset:0;display:grid;place-items:center;padding:12px;background:rgba(10,12,14,.45);opacity:0;visibility:hidden;transition:opacity var(--dur-fast) var(--ease-in),visibility 0s linear var(--dur-fast)}
.mi-dialog{max-width:320px;padding:16px;border-radius:12px;background:var(--panel);transform:scale(.96);transition:transform var(--dur-fast) var(--ease-in)}
.mi-modal.is-open{opacity:1;visibility:visible;transition:opacity var(--dur-base) var(--ease-out),visibility 0s}
.mi-modal.is-open .mi-dialog{transform:none;transition:transform var(--dur-base) var(--ease-out)}`
},
{
  id:"info-tooltip", cat:"Enter and exit", name:"Info tooltip",
  use:"Short explanations next to terms and numbers: platform fee, effective rate, loan grade.",
  avoid:"Anything people must read to decide, like the total fee. Put that on the page. Content with links or more than two lines needs a popover.",
  trigger:"Hovering the info icon for 300ms, keyboard focus on it, or a tap.",
  rules:["Hover shows the tip after 300ms and hides it 100ms after the pointer leaves, so passing over the icon does nothing.","Keyboard focus shows it at once. A tap toggles it, so touch screens never depend on hover.","The pointer can move onto the tip without it closing.","Esc, a tap outside or moving focus away closes it. Only one tip is open at a time.","It fades in and slides 4px away from the icon, and leaves faster than it came."],
  feedback:"A small dark label appears next to the term, attached to the icon that opened it.",
  edge:["Near the top of the screen the tip opens below the icon instead.","Long words and translations wrap inside a 240px width.","Required information, like the total fee, never lives only inside a tip."],
  timing:"Enter --dur-fast --ease-out after a 300ms hover delay, exit --dur-instant --ease-in",
  a11y:"Essential. The button names the term ('About platform fee') and points to the tip with aria-describedby; the tip has role=tooltip. Under reduced motion it fades without sliding.",
  demo:`<div class="col wide"><div class="row sb mi-tiprow"><span class="mi-tipw">Platform fee<button type="button" class="mi-info" aria-label="About platform fee" aria-describedby="d-tip1"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.01"/></svg></button><span class="mi-tipb" role="tooltip" id="d-tip1" data-side="top">1% of each repayment you receive. No fee on principal you have not received yet.</span></span><b class="num">1%</b></div><div class="row sb mi-tiprow"><span class="mi-tipw">Effective rate<button type="button" class="mi-info" aria-label="About effective rate" aria-describedby="d-tip2"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.01"/></svg></button><span class="mi-tipb" role="tooltip" id="d-tip2" data-side="top">Your yearly return after fees, counting that repayments come back every month.</span></span><b class="num">13.2% p.a.</b></div></div>`,
  css:`.mi-tipw{position:relative;display:inline-flex;align-items:center;gap:4px}
.mi-tiprow{margin-block:5px}
.mi-tiprow:first-child{margin-top:48px}
.mi-info{position:relative;display:inline-grid;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:none;color:var(--muted);cursor:pointer}
.mi-info::before{content:"";position:absolute;inset:-10px}
.mi-info svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
.mi-info:focus-visible{outline:2px solid var(--ink)}
@media (hover:hover){.mi-info:hover{color:var(--ink)}}
.mi-tipb{position:absolute;left:0;bottom:calc(100% + 8px);z-index:2;width:max-content;max-width:min(240px,80vw);padding:6px 10px;border-radius:8px;background:var(--ink);color:var(--panel);font-size:13px;line-height:1.45;opacity:0;visibility:hidden;transform:translateY(4px);transition:opacity var(--dur-instant) var(--ease-in),transform var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant)}
.mi-tipb[data-side=bottom]{top:calc(100% + 8px);bottom:auto;transform:translateY(-4px)}
.mi-tipb.is-on{opacity:1;visibility:visible;transform:none;transition:opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out),visibility 0s}
@media (prefers-reduced-motion:reduce){.mi-tipb,.mi-tipb[data-side=bottom]{transform:none}}`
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
  a11y:"Essential. aria-busy=true on the container while loading. The pulse stops under reduced motion.",
  demo:`<div class="col"><div class="list" id="d-skel" aria-busy="false"></div><button class="b" id="d-skelb">Reload</button></div>`,
  css:`.mi-skel{height:12px;border-radius:6px;background:var(--well);animation:mi-pulse calc(var(--dur-slower) * 3) ease-in-out infinite}
@keyframes mi-pulse{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.mi-skel{animation:none}}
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
  id:"step-progress", cat:"Loading and progress", name:"Step progress",
  use:"Flows with three or more named steps: KYC, loan application, adding a bank account.",
  avoid:"Two-step flows, and progress without named steps. Use the progress bar for a plain percentage.",
  trigger:"Finishing a step with Continue, or tapping a completed step to go back.",
  rules:["Each step shows one of four states: done (check), current, not started, or needs attention.","On Continue the check draws in the finished step, the line to the next step fills, and the next step lights up when the line arrives.","A step is validated before people can move on. A step that becomes invalid later is marked as needing attention.","Completed steps can be tapped to go back. Steps not reached yet cannot be tapped.","A line under the steps names where people are, such as 'Step 2 of 4: ID photo'. On narrow screens the step labels hide and this line carries the name."],
  feedback:"The filling line shows forward movement, and the check confirms the finished step is saved.",
  edge:["Resuming a saved application opens on the first step that is not done.","A step rejected after it was done, like a blurry ID photo, goes back to needs attention and becomes the current step. Later steps keep their state.","Going back to an earlier step does not undo the steps after it."],
  timing:"Line fill --dur-base --ease-move, then the next step --dur-fast; check --dur-fast",
  a11y:"Essential. aria-current=step on the current step, and its name in a polite live region. States are also written as text, not shown by colour alone. Under reduced motion the line does not fill; states change at once.",
  demo:`<div class="col wide mi-stepw"><ol class="mi-steps" id="d-steps" aria-label="Application steps"><li data-st="done"><button type="button"><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">1</span></i><span class="lb">Your details</span><span class="sr">, completed</span></button></li><li data-st="cur" aria-current="step"><button type="button" disabled><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">2</span></i><span class="lb">ID photo</span><span class="sr"></span></button></li><li data-st="todo"><button type="button" disabled><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">3</span></i><span class="lb">Selfie</span><span class="sr"></span></button></li><li data-st="todo"><button type="button" disabled><i class="nd" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg><span class="n">4</span></i><span class="lb">Bank account</span><span class="sr"></span></button></li></ol><p class="msg" id="d-stepm" role="status">Step 2 of 4: ID photo</p><div class="row"><button class="b" id="d-stepb">Back</button><button class="b pri" id="d-stepn">Continue</button></div><button class="lnk" id="d-stepx" aria-disabled="true">Simulate rejected ID photo</button></div>`,
  css:`.mi-stepw{container-type:inline-size}
.mi-steps{display:flex;align-self:stretch;margin:0;padding:0;list-style:none}
.mi-steps li{position:relative;flex:1;text-align:center}
.mi-steps button{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;min-height:44px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer}
.mi-steps button:disabled{cursor:default}
.mi-steps button:focus-visible{outline:2px solid var(--ink)}
.mi-steps li+li::before,.mi-steps li+li::after{content:"";position:absolute;top:11px;left:calc(-50% + 16px);right:calc(50% + 16px);height:2px}
.mi-steps li+li::before{background:var(--track)}
.mi-steps li+li::after{background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform var(--dur-base) var(--ease-move)}
.mi-steps li:not([data-st=todo])::after{transform:scaleX(1)}
.mi-steps .nd{display:grid;place-items:center;width:24px;height:24px;border:1.5px solid var(--track);border-radius:50%;background:var(--panel);color:var(--muted);font-size:12px;font-weight:500;font-style:normal;transition:border-color var(--dur-fast) var(--ease-out),background-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out)}
.mi-steps .nd>*{grid-area:1/1}
.mi-steps .nd svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:16;stroke-dashoffset:16;transition:stroke-dashoffset var(--dur-fast) var(--ease-out)}
.mi-steps [data-st=cur] .nd{border:2px solid var(--accent);color:var(--ink);transition-delay:var(--dur-base)}
.mi-steps [data-st=done] .nd{border-color:var(--accent);background:var(--accent)}
.mi-steps [data-st=done] .n,.mi-steps [data-st=err] .n{visibility:hidden}
.mi-steps [data-st=done] .nd svg{stroke-dashoffset:0}
.mi-steps [data-st=err] .nd{border-color:var(--err);background:var(--err-bg);color:var(--err)}
.mi-steps [data-st=err] .nd::after{content:"!";grid-area:1/1}
.mi-steps .lb{font-size:13px;color:var(--muted)}
.mi-steps [data-st=cur] .lb,.mi-steps [data-st=err] .lb{color:var(--ink);font-weight:500}
.mi-stepw .lnk[aria-disabled=true]{color:var(--muted);text-decoration:none;cursor:default}
.mi-steps .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@container (max-width:340px){.mi-steps .lb{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}`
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
  id:"transaction-status", cat:"Reactions and status", name:"Transaction status",
  use:"The screen after a money action, like withdraw, pay or disburse: pending, then success or failure.",
  avoid:"Actions that finish at once or move no money. Use the loading button or a toast.",
  trigger:"System, after the person confirms a transaction.",
  rules:["Show success only after the server confirms. An honest pending state beats a fake progress bar.","Pending shows a calm spinning ring and plain text. After 8s the text says the transfer is still processing, that it is safe to leave, and links to history.","On success the circle draws, then the check, then the amount and reference fade up. No confetti or bounce.","Failure shows a still icon, a plain reason and Try again. Retrying reuses the same request key, so the money cannot move twice.","Focus moves to the result title when the result arrives. On mobile, pair it with a short haptic."],
  feedback:"The ring turns into a drawn check or a still warning icon. The title says what happened, and the reference number proves it.",
  edge:["The app is closed while pending: show this status again when it reopens.","Success arrives after the person left: send a push notification and show a toast on their next visit.","Pending for hours, like over a bank holiday: say when the money will likely land instead of repeating 'Processing'.","A timeout is not a failure: check the status before offering Try again."],
  timing:"Circle --dur-slow --ease-out, then check --dur-base, then details --dur-base; ring --dur-spin",
  a11y:"Essential. Pending text sits in a polite live region and focus moves to the result title. Under reduced motion the icons appear without drawing and the ring turns slower.",
  demo:`<div class="col" id="d-txn"><div class="mi-txn" data-st="idle"><div class="mi-txn-i"><div class="mi-txn-o" role="radiogroup" aria-label="Demo outcome"><label class="opt"><input type="radio" name="d-txno" value="ok" checked> Bank confirms</label><label class="opt"><input type="radio" name="d-txno" value="fail"> Bank declines</label><label class="opt"><input type="radio" name="d-txno" value="slow"> Bank is slow</label></div><button class="b pri" id="d-txnb">Withdraw Rp 5.000.000</button></div><div class="mi-txn-r"><span class="mi-txn-ic"><i class="mi-txn-ring"></i><svg class="ok" viewBox="0 0 52 52" aria-hidden="true"><circle class="c" cx="26" cy="26" r="23"/><path class="k" d="M15 27l7 7 15-16"/></svg><svg class="no" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M26 15v14M26 36v.01"/></svg></span><p class="mi-txn-t" id="d-txnt" tabindex="-1"></p><p class="msg" id="d-txns" role="status"></p><p class="msg mi-txn-f">The bank declined the transfer. Your money has not moved.</p><div class="mi-txn-d"><b class="big num">Rp 5.000.000</b><span class="k num">To BCA •••• 7890</span><span class="k num">Ref. TRX-0518-0042</span></div><div class="row mi-txn-a" id="d-txna"></div></div></div></div>`,
  css:`.mi-txn{width:100%}
.mi-txn-i{display:flex;flex-direction:column;align-items:flex-start;gap:10px}
.mi-txn-o{display:flex;flex-direction:column;gap:2px}
.mi-txn-r{display:none;flex-direction:column;align-items:center;gap:8px;text-align:center}
.mi-txn:not([data-st=idle]) .mi-txn-i{display:none}
.mi-txn:not([data-st=idle]) .mi-txn-r{display:flex}
.mi-txn-ic{position:relative;width:52px;height:52px}
.mi-txn-ic>*{position:absolute;inset:0;width:52px;height:52px;visibility:hidden}
.mi-txn-ring{border:3px solid var(--well);border-top-color:var(--ink);border-radius:50%}
.mi-txn[data-st=busy] .mi-txn-ring{visibility:visible;animation:mi-rot var(--dur-spin) linear infinite}
@keyframes mi-rot{to{transform:rotate(360deg)}}
.mi-txn-ic svg{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mi-txn[data-st=ok] .mi-txn-ic .ok,.mi-txn[data-st=fail] .mi-txn-ic .no{visibility:visible}
.mi-txn-ic .ok{stroke:var(--ok)}
.mi-txn-ic .no{stroke:var(--err)}
.mi-txn-ic .c{stroke-dasharray:145;stroke-dashoffset:145;transform:rotate(-90deg);transform-box:fill-box;transform-origin:center}
.mi-txn-ic .k{stroke-dasharray:32;stroke-dashoffset:32}
.mi-txn[data-st=ok] .mi-txn-ic .c{stroke-dashoffset:0;transition:stroke-dashoffset var(--dur-slow) var(--ease-out)}
.mi-txn[data-st=ok] .mi-txn-ic .k{stroke-dashoffset:0;transition:stroke-dashoffset var(--dur-base) var(--ease-out) var(--dur-slow)}
.mi-txn-t{margin:0;font-size:17px;font-weight:500;line-height:1.3}
.mi-txn-t:focus{outline:none}
.mi-txn .msg:empty,.mi-txn-a:empty{display:none}
.mi-txn-f,.mi-txn-d{display:none}
.mi-txn[data-st=fail] .mi-txn-f{display:block}
.mi-txn[data-st=ok] .mi-txn-d{display:flex;flex-direction:column;align-items:center;gap:2px;animation:mi-txn-up var(--dur-base) var(--ease-out) calc(var(--dur-slow) + var(--dur-fast)) backwards}
.mi-txn-d .big{line-height:1.2}
.mi-txn-d .k{line-height:1.4}
.mi-txn-a{justify-content:center}
@keyframes mi-txn-up{from{opacity:0;transform:translateY(4px)}}`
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
- **Accessibility:** ${p.a11y}

**Rules**

${p.rules.map((r,i)=>(i+1)+". "+r).join("\n")}

**Edge cases**

${p.edge.map(r=>"- "+r).join("\n")}`;
}

/* Expands the compact one-line CSS in each pattern for display and copying. */
function prettyCss(css) {
  let out = "", depth = 0, buf = "";
  const pad = () => "  ".repeat(depth), flush = () => { const t = buf.trim(); buf = ""; return t; };
  const decl = t => t.replace(/^([-\w]+):\s*/, "$1: ");
  for (const ch of css) {
    if (ch === "{") { out += pad() + flush() + " {\n"; depth++; }
    else if (ch === ";") out += pad() + decl(flush()) + ";\n";
    else if (ch === "}") { const t = flush(); if (t) out += pad() + decl(t) + ";\n"; depth = Math.max(0, depth - 1); out += pad() + "}\n"; }
    else if (ch === "\n" && depth === 0) flush();
    else buf += ch;
  }
  return (out + flush()).trim();
}

if (typeof module !== "undefined") module.exports = { TOKENS_CSS, RULES, PATTERNS, specMd, prettyCss };
