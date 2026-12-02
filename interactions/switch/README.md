# Toggle switch

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/switch/) · [All interactions](../../README.md)


- **Category:** Selection
- **Use for:** Settings that take effect immediately: auto-invest, notifications, biometric login.
- **Avoid:** Choices that need a Save button. Use a checkbox there.
- **Trigger:** Tap on the switch or its label.
- **Feedback:** Knob position plus track color. Label text states the result.
- **Timing:** `--dur-base, --ease-move`
- **Reduced motion:** Essential. role=switch with aria-checked; color is never the only cue.

**Rules**

1. Knob slides and track fills at the same time.
2. State applies immediately (optimistic).
3. If the save fails, slide back and explain why.

**Edge cases**

- Rapid toggling: send only the final state to the server.
- Toggles with legal effect (consent) need confirmation, not just a switch.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behaviour (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="row">
<button class="mi-switch" role="switch" aria-checked="false" id="d-sw" aria-labelledby="d-swl">
<span>
</span>
</button>
<span id="d-swl">Auto-invest off</span>
</div>
```

## CSS

```css
.mi-switch{position:relative;width:48px;height:28px;padding:0;border:0;border-radius:14px;background:var(--track);cursor:pointer;transition:background-color var(--dur-base) var(--ease-out)}
.mi-switch span{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform var(--dur-base) var(--ease-move)}
.mi-switch[aria-checked=true]{background:var(--accent)}
.mi-switch[aria-checked=true] span{transform:translateX(20px)}
```
