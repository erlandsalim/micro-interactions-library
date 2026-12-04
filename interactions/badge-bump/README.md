# Badge bump

[Live demo](https://erlandsalim.github.io/micro-interactions-library/interactions/badge-bump/) · [All interactions](../../README.md)


- **Category:** Reactions and status
- **Use for:** Unread counts on notifications, inbox, cart.
- **Avoid:** Counts that change every second. It becomes noise.
- **Trigger:** System, the count goes up.
- **Feedback:** Bump catches the eye without a sound or banner.
- **Timing:** `--dur-slow --ease-spring`
- **Accessibility:** Bump removed under reduced motion; label says 'Notifications, 3 unread'.

**Rules**

1. Badge scales up briefly and settles.
2. Only bump on increase, never on decrease.
3. Above 99 show 99+.

**Edge cases**

- Several new items at once: one bump, not one per item.
- Count reaches 0: badge fades out.

## Files

- `style.css`: the pattern's CSS. It reads timing and colors from [`tokens.css`](../../tokens.css).
- `script.js`: the demo behaviour (plain JavaScript, no libraries).
- `index.html`: the standalone demo page with the markup.

## Markup

```html
<div class="row">
<span class="bell" aria-label="Notifications">
<svg viewBox="0 0 24 24">
<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>
</svg>
<span class="mi-badge num" id="d-badge">2</span>
</span>
<button class="b" id="d-badgeb">New notification</button>
</div>
```

## CSS

```css
.mi-badge {
  position: absolute;
  top: -4px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: var(--accent);
  color: #fff;
  font-size: 12px;
  line-height: 20px;
  text-align: center;
}
.mi-badge.is-bump {
  animation: mi-bump var(--dur-slow) var(--ease-spring);
}
@keyframes mi-bump {
  0% {
    transform: scale(1);
  }
  40% {
    transform: scale(1.35);
  }
  100% {
    transform: scale(1);
  }
}
```
