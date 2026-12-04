# Progress bar

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/progress-bar/) · [All interactions](../../README.md)


- **Category:** Loading and progress
- **Use for:** Uploads, multi-step processes, anything with a known percentage.
- **Avoid:** Unknown duration. Use the indeterminate version or a spinner.
- **Trigger:** System, while a task runs.
- **Feedback:** Bar fills plus a percentage; ends with a clear done state.
- **Timing:** `--dur-slow --ease-move per update`
- **Accessibility:** Essential. role=progressbar with aria-valuenow.

**Rules**

1. Bar width follows real progress, eased between updates.
2. Never go backward.
3. At 100% show the result, then hide the bar.

**Edge cases**

- Stuck at one value for 10s: add 'This is taking longer than usual'.
- Failure: bar turns red and offers retry.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behaviour (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="col">
<div class="row sb">
<span>KTP photo.jpg</span>
<span class="num" id="d-pct">0%</span>
</div>
<div class="mi-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="d-bar">
<i>
</i>
</div>
<button class="b" id="d-progb">Upload</button>
</div>
```

## CSS

```css
.mi-bar {
  height: 6px;
  border-radius: 3px;
  background: var(--well);
  overflow: hidden;
}
.mi-bar i {
  display: block;
  height: 100%;
  width: 0;
  background: var(--accent);
  transition: width var(--dur-slow) var(--ease-move);
}
.mi-bar.is-done i {
  background: var(--ok);
}
.mi-bar.is-indet i {
  width: 40%;
  animation: mi-indet 1.2s var(--ease-move) infinite;
}
@keyframes mi-indet {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(250%);
  }
}
```
