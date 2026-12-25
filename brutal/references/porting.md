# Porting to other stacks

## Tailwind CSS v4
Declare layer order first so utilities still win:

```css
@layer theme, base, nb, components, utilities;
@import "tailwindcss";
@import "./brutal/assets/tokens.css";
@import "./brutal/assets/components.css";

@theme inline {
  --color-surface: var(--nb-surface);
  --color-ink: var(--nb-ink);
  --color-line: var(--nb-border);
  --color-primary: var(--nb-primary);
  --shadow-brutal: var(--nb-shadow-md) var(--nb-shadow-md) 0 var(--nb-shadow);
}
```
Then `class="bg-surface text-ink border-3 border-line shadow-brutal"`. Tailwind's preflight replaces element styling, so import `base.css` only if you want plain elements styled, and check the result.

## React, Vue, Svelte
Import the CSS once at the root. Map component variants to `nb-*` classes. With CSS Modules or CSS-in-JS, read the variables; do not copy hex values. With component libraries (MUI, shadcn/ui, Radix...), map their theme variables to the tokens and keep their behavior.

## Native and non-CSS UIs
Translate the values, not the CSS:

| Token | Light | Dark |
|---|---|---|
| background | #f3efe4 | #121217 |
| surface | #ffffff | #22222c |
| ink | #111111 | #f6f4ee |
| border | #111111 | #e9e6f2 |
| shadow | #111111 | #77729c |
| primary | #ffde00 | #ffd91f |
| secondary | #29d3ff | #52d2fa |
| accent | #ff6b98 | #ff85a9 |
| on accent | #111111 | #111111 |

Border 3, shadow offset 3/5/10 with blur 0, radius 0. Platforms whose shadow API always blurs need a solid offset rectangle behind the view.
