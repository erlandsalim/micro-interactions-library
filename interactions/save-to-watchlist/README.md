# Save to watchlist

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/save-to-watchlist/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** Bookmark, favorite, watchlist and like buttons.
- **Avoid:** Serious actions, because the bounce makes things feel playful.
- **Trigger:** Tapping the icon.
- **Feedback:** The pop and fill feel like a small reward for a small action.
- **Timing:** `--dur-slow --ease-spring`
- **Accessibility:** Non-essential motion. Under reduced motion there is no pop, and aria-pressed carries the state.

**Rules**

1. The icon fills and pops, overshooting slightly.
2. The count updates at the same time.
3. Tapping again undoes it, with no pop on the way out.

**Edge cases**

- If the server fails, empty the icon again and show a toast.
- Treat a double tap as one toggle, not two.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behavior (plain JavaScript, no libraries).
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
