# Save to watchlist

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/save-to-watchlist/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** Bookmark, favourite, watchlist, like.
- **Avoid:** Serious actions. Bounce makes things feel playful.
- **Trigger:** Tap on the icon.
- **Feedback:** Pop plus fill makes a small reward for a small action.
- **Timing:** `--dur-slow --ease-spring`
- **Accessibility:** Pop removed under reduced motion; aria-pressed carries the state.

**Rules**

1. Icon fills and pops with a slight overshoot.
2. Count updates at the same time.
3. Undo by tapping again; no pop on the way out.

**Edge cases**

- Server fails: unfill and show a toast.
- Double tap: treat as one toggle, not two.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behaviour (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="row">
<button class="mi-like" id="d-like" aria-pressed="false" aria-label="Save to watchlist">
<svg viewBox="0 0 24 24">
<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>
</svg>
</button>
<span class="num" id="d-likec">38 lenders watching</span>
</div>
```

## CSS

```css
.mi-like {
  width: 44px;
  height: 44px;
  border: 0;
  background: none;
  cursor: pointer;
  color: var(--muted);
}
.mi-like svg {
  width: 28px;
  height: 28px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linejoin: round;
}
.mi-like.is-on {
  color: var(--accent);
}
.mi-like.is-on svg {
  fill: currentColor;
  animation: mi-pop var(--dur-slow) var(--ease-spring);
}
@keyframes mi-pop {
  0% {
    transform: scale(.7);
  }
  100% {
    transform: scale(1);
  }
}
```
