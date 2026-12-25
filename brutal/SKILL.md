---
name: brutal
description: Apply a neo-brutalist visual style (thick borders, hard offset shadows, flat bold color, square corners) to any website or app UI, new or existing, including dark mode and custom widgets such as terminals or code editors. Use when asked for neo-brutalism, neubrutalism or a "brutalist" UI look.
---

# Brutal

A reusable style layer. It helps a project look neo-brutalist; it does not dictate layout or identity.

## Workflow

1. **Read the project first.** Find the stack (plain HTML, React/Vue/Svelte, Tailwind, component library, native), existing styles, theme mechanism and brand colors. Keep the project's structure, copy and behavior.
2. **Pick an integration level.**

   | Situation | Use |
   |---|---|
   | New or unstyled HTML | `assets/brutal.css` (everything) |
   | Existing site with its own element styles | `tokens.css` + `components.css` (skip `base.css`) |
   | Needs modals, menus, tooltips, toasts | add `overlays.css`, and `behaviors.js` if there is no framework doing it |
   | Terminal, editor, chat, window chrome | add `patterns.css` |
   | Tailwind, CSS-in-JS, native app | port the tokens: `references/porting.md` |

   Copy the files into the project; keep `tokens.css` next to whatever imports it.
3. **Theme with tokens**, not by editing the library: `references/theming.md`.
4. **Add classes where they mean something** (`references/components.md`). Layout stays in the project's own CSS.
5. **Something not covered?** Build it with `references/custom-components.md`.
6. **Verify** (below) before reporting done.

## Design rules

- Borders: 3px solid for containers and controls, 2px inside them.
- Shadows: hard offset, zero blur, down and to the right. Bigger means higher.
- Color: flat fills, no gradients used as decoration. One dominant accent, one or two supporting ones. Most of the page stays neutral; if everything is loud, nothing is.
- Text on an accent fill is always near-black, in both themes.
- Corners: square by default (`--nb-radius`).
- Type: heavy display headings, readable sans body, mono for labels and metadata. Do not uppercase paragraphs.
- Motion: short and physical. Hover lifts, press sinks. Only interactive things move.
- Space: at least `--nb-space-5` between shadowed blocks. Crowding kills this style.
- Frames are opt-in. Do not box icons, logos or every image.

## Rules when editing a project

- Never add `!important` or global `*` overrides to force the look. The library uses cascade layers, so unlayered project CSS wins; if a style does not apply, remove or scope the conflicting project rule.
- A project reset such as `* { margin: 0; padding: 0 }` that is not in a layer overrides the library. Move it into a layer declared before `nb.*`.
- Do not replace accessible widgets from a component library; restyle them.
- Keep existing focus, keyboard and ARIA behavior.

## Verify

- Check **light and dark** themes, at about 375px and 1280px wide.
- Text contrast at least 4.5:1 (3:1 for large text), including hover, selected, zebra rows and text inside colored boxes.
- No two shadowed blocks touching; no horizontal page scroll.
- Tab through the page: focus is visible everywhere.
- `prefers-reduced-motion` disables movement.

If you can run a browser, take screenshots and look at them; otherwise say what you could not check.

## Browser support

Current evergreen browsers (needs cascade layers, `light-dark()`, `@property`). `::details-content` animation is a progressive enhancement. For older targets, replace `light-dark()` with a `[data-theme="dark"]` block.
