# Hover lift

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/hover-lift/) · [All interactions](../../README.md)


- **Category:** Press, hover and focus
- **Use for:** Clickable cards and rows on desktop, so people know the whole block is a target.
- **Avoid:** Touch devices, and blocks that are not clickable.
- **Trigger:** Mouse pointer enters the element.
- **Feedback:** Card rises slightly; border darkens.
- **Timing:** `--dur-fast, --ease-out`
- **Accessibility:** Non-essential. Off under reduced motion; border change stays.

**Rules**

1. Move up 2px and strengthen the border.
2. Only on devices that can hover (media query).
3. Never put essential information only on hover.

**Edge cases**

- Keyboard focus needs its own visible focus ring.
- Large grids: do not lift neighbours or reflow the layout.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="tile mi-lift" tabindex="0">
<b>Loan LN-1042</b>
<span>12.5% p.a. · 6 months · Grade B</span>
</div>
```

## CSS

```css
.mi-lift {
  transition: transform var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out);
}
@media (hover:hover) {
  .mi-lift:hover {
    transform: translateY(-2px);
    border-color: var(--ink);
  }
}
```
