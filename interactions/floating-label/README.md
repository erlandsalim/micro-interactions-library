# Floating label

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/floating-label/) · [All interactions](../../README.md)


- **Category:** Forms
- **Use for:** Dense forms where space is tight but labels must stay visible.
- **Avoid:** Long labels that would not fit when shrunk.
- **Trigger:** Focus on the field, or the field has a value.
- **Feedback:** Label moves to make room for typing, so context is never lost.
- **Timing:** `--dur-fast, --ease-out`
- **Accessibility:** Essential label stays in the DOM and linked with for/id.

**Rules**

1. Label sits inside the field like a placeholder, then moves up and shrinks on focus.
2. Label stays up while there is a value.
3. Never use a placeholder alone as the label.

**Edge cases**

- Browser autofill: style :autofill the same as filled.
- Error state turns the label red too.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- No JavaScript needed. CSS does all the work.
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="mi-float">
<input id="d-fl" placeholder=" " autocomplete="off">
<label for="d-fl">Full name as on KTP</label>
</div>
```

## CSS

```css
.mi-float {
  position: relative;
  width: min(280px,100%);
}
.mi-float input {
  width: 100%;
  height: 52px;
  padding: 20px 12px 6px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font: inherit;
  background: var(--panel);
  color: var(--ink);
}
.mi-float label {
  position: absolute;
  left: 12px;
  top: 16px;
  color: var(--muted);
  transform-origin: left top;
  pointer-events: none;
  transition: transform var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out);
}
.mi-float input:focus+label,.mi-float input:not(:placeholder-shown)+label {
  transform: translateY(-9px) scale(.78);
  color: var(--ink);
}
```
