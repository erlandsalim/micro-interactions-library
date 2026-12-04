# Toast slide-in

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/toast/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Confirming a low-risk action that just happened: saved, copied, sent.
- **Avoid:** Errors that need action, and anything about money failing. Use inline messages or a dialog.
- **Trigger:** System, right after an action succeeds.
- **Feedback:** Bar enters from where it lives, then leaves the same way, faster.
- **Timing:** `Enter --dur-slow --ease-out, exit --dur-base --ease-in`
- **Accessibility:** Essential feedback, but movement can drop to a fade.

**Rules**

1. Slides up from the bottom edge and fades in.
2. Auto-dismisses after 4s; hovering or focusing pauses the timer.
3. Max one toast at a time; a new one replaces the old.
4. Offer Undo when the action is reversible.

**Edge cases**

- Mobile keyboard open: place it above the keyboard.
- Screen reader users must hear it: role=status, aria-live=polite.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behaviour (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<button class="b" id="d-toastb">Save draft</button>
<div class="mi-toast" id="d-toast" role="status" aria-live="polite">
<span>Draft saved</span>
<button class="lnk" id="d-undo">Undo</button>
</div>
```

## CSS

```css
.mi-toast {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--panel);
  opacity: 0;
  visibility: hidden;
  transform: translateY(calc(100% + 12px));
  transition: opacity var(--dur-base) var(--ease-in),transform var(--dur-base) var(--ease-in),visibility 0s linear var(--dur-base);
}
.mi-toast.is-open {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity var(--dur-slow) var(--ease-out),transform var(--dur-slow) var(--ease-out),visibility 0s;
}
```
