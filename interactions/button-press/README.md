# Button press

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/button-press/) · [All interactions](../../README.md)


- **Category:** Press, hover and focus
- **Use for:** Any tappable element: buttons, cards, list rows, icon buttons.
- **Avoid:** Disabled elements, and text links inside paragraphs.
- **Trigger:** Pointer or key down on the element.
- **Feedback:** Element shrinks slightly. Optional light haptic on mobile.
- **Timing:** `--dur-instant, --ease-out`
- **Accessibility:** Essential. Keep it, the movement is tiny.

**Rules**

1. Scale to 0.96 while held, return on release.
2. Drag off the element cancels the action, and the scale returns.
3. Space and Enter show the same pressed state as a tap.

**Edge cases**

- Fast taps under 100ms must still register the action.
- Do not combine with a color flash; one signal is enough.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<button class="b pri mi-press">Fund loan</button>
```

## CSS

```css
.mi-press {
  transition: transform var(--dur-instant) var(--ease-out);
}
.mi-press:active {
  transform: scale(.96);
}
```
