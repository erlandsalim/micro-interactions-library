# Micro-interaction library

Small UI moments, like a button reacting when tapped or a bar sliding in instead of popping up, each with a live demo, a written spec and copy-paste CSS.

I made this as my personal library as a product manager, but feel free to browse around and use this :)
p.s: I worked in fintech for years so you'll see a lot of fintech references here.

**[Open the live demo](https://erlandsalim.github.io/micro-interactions-library/)**

Most micro-interaction collections give you the animation. This one also gives you the rules behind it: when to use it, when not to, what triggers it, what happens on a slow network or a double tap, and how it behaves for people who turn motion off. That makes it useful for product managers and designers writing specs, not only for engineers writing CSS.

## What's inside

| Interaction | Category | What it is for |
| --- | --- | --- |
| [Button press](interactions/button-press/) | Press, hover and focus | Any tappable element: buttons, cards, list rows, icon buttons. |
| [Hover lift](interactions/hover-lift/) | Press, hover and focus | Clickable cards and rows on desktop, so people know the whole block is a target. |
| [Table row hover and select](interactions/table-row/) | Press, hover and focus | Tables where clicking a row opens or selects it: loan lists, transactions, lender portfolios. |
| [Filter option highlight](interactions/filter-option/) | Press, hover and focus | Picking filter values from a fixed list: loan grade, tenor, status, bank. |
| [Focus ring](interactions/focus-ring/) | Press, hover and focus | Every element people can reach with Tab: buttons, links, fields, chips, cards. |
| [Loading to success button](interactions/loading-button/) | Buttons and actions | Any action that waits on a server: pay, disburse, submit, top up. |
| [Copy to clipboard](interactions/copy-to-clipboard/) | Buttons and actions | Virtual account numbers, referral codes, transaction IDs, API keys. |
| [Show and hide balance](interactions/balance-hide/) | Buttons and actions | Money people may not want seen over their shoulder: wallet balance, total funded, outstanding loan. |
| [Toggle switch](interactions/toggle-switch/) | Selection | Settings that take effect immediately: auto-invest, notifications, biometric login. |
| [Checkbox draw](interactions/checkbox/) | Selection | Consent, terms agreement, multi-select lists. |
| [Segmented control](interactions/segmented-control/) | Selection | Switching views of the same data: 1M / 3M / 1Y, Active / Repaid, list / grid. |
| [Range slider with value bubble](interactions/range-slider/) | Selection | Loan amount, tenor or auto-invest budget, where the feel matters more than the exact number. |
| [Stepper with hold to repeat](interactions/stepper/) | Selection | Small whole numbers people nudge up or down: tenor in months, loan units. |
| [Toast slide-in](interactions/toast/) | Enter and exit | Confirming a low-risk action that just happened: saved, copied, sent. |
| [Bottom sheet](interactions/bottom-sheet/) | Enter and exit | Picking from a short list on mobile: bank, tenor, payment method. |
| [Dropdown menu](interactions/dropdown-menu/) | Enter and exit | Sort, filter and overflow menus attached to a button. |
| [Accordion expand](interactions/accordion/) | Enter and exit | FAQs, fee breakdowns, optional detail under a summary. |
| [Confirmation dialog](interactions/confirmation-dialog/) | Enter and exit | Destructive or costly actions: cancel funding, withdraw all, delete account. |
| [Info tooltip](interactions/info-tooltip/) | Enter and exit | Short explanations next to terms and numbers: platform fee, effective rate, loan grade. |
| [Inline validation](interactions/inline-validation/) | Forms | Fields with a format rule: NIK, phone, email, account number. |
| [Floating label](interactions/floating-label/) | Forms | Dense forms where space is tight but labels must stay visible. |
| [Validate when typing stops](interactions/validate-on-pause/) | Forms | Checks people want before moving on: bank account name lookup, referral code, NIK already registered. |
| [OTP code input](interactions/otp-input/) | Forms | One-time codes from SMS, WhatsApp or email: login, transaction approval, changing a bank account. |
| [Amount input formatting](interactions/amount-input/) | Forms | Any Rupiah amount people type: top up, funding, withdrawal, loan amount. |
| [Show and hide password](interactions/password-toggle/) | Forms | Password fields people type blind and want to check: sign up, login, changing a password. |
| [Character counter](interactions/char-counter/) | Forms | Fields with a length limit people are likely to hit: transfer notes, bank remarks, loan purpose. |
| [PIN pad](interactions/pin-pad/) | Forms | PINs people chose themselves to approve money actions: payments, withdrawals, unlocking the app. |
| [Skeleton loader](interactions/skeleton-loader/) | Loading and progress | Lists, cards and dashboards loading for more than ~300ms. |
| [Progress bar](interactions/progress-bar/) | Loading and progress | Uploads, multi-step processes, anything with a known percentage. |
| [Step progress](interactions/step-progress/) | Loading and progress | Flows with three or more named steps: KYC, loan application, adding a bank account. |
| [Number count-up](interactions/number-count-up/) | Loading and progress | A balance or total changing because of something that just happened: repayment received, top-up done. |
| [Inline retry](interactions/inline-retry/) | Loading and progress | One section that failed to load while the rest of the page worked: recent repayments, a chart, documents. |
| [Save to watchlist](interactions/save-to-watchlist/) | Reactions and status | Bookmark, favourite, watchlist, like. |
| [Badge bump](interactions/badge-bump/) | Reactions and status | Unread counts on notifications, inbox, cart. |
| [Transaction status](interactions/transaction-status/) | Reactions and status | The screen after a money action, like withdraw, pay or disburse: pending, then success or failure. |
| [Status change chip](interactions/status-chip/) | Reactions and status | A loan, KYC check or payout changing status while people look at it. |
| [Auto-save indicator](interactions/auto-save/) | Reactions and status | Drafts and settings that save without a button: application drafts, notes, profile fields. |
| [Pull to refresh](interactions/pull-to-refresh/) | Gestures | Mobile feeds and lists where new items arrive: transactions, notifications, loan marketplace. Apps have no browser refresh button. |
| [Drag to reorder](interactions/drag-to-reorder/) | Gestures | Lists people order themselves: task queues, watchlists, saved bank accounts, dashboard widgets. |
| [Swipe to reveal actions](interactions/swipe-actions/) | Gestures | One quick action on mobile list rows: archive a notification, mark as read, remove from watchlist. |

## How to use it

1. **Add the tokens.** Link [`tokens.css`](tokens.css) once in your project. It holds every duration and easing curve, plus color variables you should map to your own design system.
2. **Pick a pattern.** Open its folder in [`interactions/`](interactions/). Each folder has:
   - `style.css`: the pattern's CSS, reading only from the tokens
   - `script.js`: the behaviour, if the pattern needs any (plain JavaScript)
   - `index.html`: a standalone demo with the markup
   - `README.md`: the full spec
3. **Copy the spec into your PRD.** On the live demo, every card has a *Copy spec* button that gives you the spec as markdown.

No frameworks, no build step to use it, no dependencies.

## Motion tokens

| Token | Value | Used for |
| --- | --- | --- |
| `--dur-instant` | 100ms | Press feedback, hover color |
| `--dur-fast` | 150ms | Hover, small menus, label moves |
| `--dur-base` | 220ms | Toggles, checkboxes, tabs, exits |
| `--dur-slow` | 300ms | Toasts, sheets, dialogs entering |
| `--dur-slower` | 450ms | Large panels |
| `--ease-out` | `cubic-bezier(.2,.8,.2,1)` | Things entering |
| `--ease-in` | `cubic-bezier(.4,0,1,1)` | Things leaving |
| `--ease-move` | `cubic-bezier(.4,0,.2,1)` | Things moving on screen |
| `--ease-spring` | `cubic-bezier(.34,1.56,.64,1)` | Playful reactions only |

## The eight rules

1. **Every animation answers a question.** What happened, where did it go, or is it working. If removing it loses nothing, remove it.
2. **Exit faster than enter.** Ease-out at full duration coming in, ease-in at about 70% going out.
3. **Distance sets duration.** A button press is 100ms; a sheet crossing the screen is 300ms. Nothing goes past 500ms, except the spinner loop and the number count-up.
4. **Frequency shortens it.** Something seen 50 times a day gets the quietest version.
5. **Never block input.** Only lock what would cause a double submit.
6. **Respect reduced motion.** Feedback stays (color, text, icons). Movement, bounce and shake go.
7. **Truth before delight.** Never show success before the server confirms it, especially with money.
8. **Gestures always have a fallback.** Pull, drag and swipe are shortcuts. Each one needs a button, key or menu that does the same thing.

## Project structure

```
index.html            gallery page (the live demo)
tokens.css            motion and color tokens
assets/
  patterns.js         every pattern: spec, markup and CSS (the source of truth)
  demos.js            demo behaviour for each pattern
  base.css, site.css  page styles
  app.js              gallery logic
interactions/<name>/  one self-contained folder per pattern (generated)
scripts/build.js      regenerates interactions/ and tokens.css
```

## Editing or adding a pattern

Edit `assets/patterns.js` (and `assets/demos.js` if it needs JavaScript), then run:

```bash
node scripts/build.js
```

That rewrites `tokens.css` and every folder in `interactions/`. The gallery page reads `patterns.js` directly, so it updates without a build.

Suggestions and pull requests are welcome. A new pattern needs all the spec fields, not only the animation.

## Sources and credits

- Dan Saffer, *Microinteractions* (O'Reilly), for the trigger, rules, feedback, loops and modes model used in every spec
- Nielsen Norman Group articles on animation duration and purpose in UX
- WCAG 2.2 success criteria 2.5.1 Pointer Gestures and 2.5.7 Dragging Movements, for the gesture fallbacks
- Inspired by [silvvrodriguez/micro-interactions-library](https://github.com/silvvrodriguez/micro-interactions-library)

Names, amounts and account numbers in the demos are sample data.

## License

[MIT](LICENSE) © 2026 Erland Andriano
