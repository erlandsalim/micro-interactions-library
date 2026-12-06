# Dropdown menu

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/dropdown-menu/) · [All interactions](../../README.md)


- **Category:** Enter and exit
- **Use for:** Sort, filter and overflow menus attached to a button.
- **Avoid:** Primary navigation on mobile. Use a sheet.
- **Trigger:** Tap on the menu button.
- **Feedback:** Menu appears attached to the thing that opened it.
- **Timing:** `Enter --dur-fast --ease-out, exit --dur-instant --ease-in`
- **Accessibility:** Essential. aria-expanded on the button; arrow keys inside the menu.

**Rules**

1. Grows from the button's corner: scale 0.96 to 1 plus fade.
2. Closes on choice, outside tap or Esc.
3. Closing is almost instant.

**Edge cases**

- Near the screen bottom: open upward and set the origin to bottom.
- Opening a second menu closes the first without both animating.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behaviour (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-menuwrap">
<button class="b" id="d-menub" aria-expanded="false" aria-haspopup="menu">Sort: <b id="d-sort">Newest</b>
</button>
<div class="mi-menu" id="d-menu" role="menu">
<button role="menuitem">Newest</button>
<button role="menuitem">Highest return</button>
<button role="menuitem">Shortest tenor</button>
</div>
</div>
```

## CSS

```css
.mi-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 180px;
  padding: 4px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
  transform-origin: top left;
  opacity: 0;
  visibility: hidden;
  transform: scale(.96) translateY(-4px);
  transition: opacity var(--dur-instant) var(--ease-in),transform var(--dur-instant) var(--ease-in),visibility 0s linear var(--dur-instant);
}
.mi-menu.is-open {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out),visibility 0s;
}
.mi-menuwrap {
  align-self: start;
}
```
