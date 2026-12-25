<p align="center">
  <img src="assets/brutal-icon.svg" alt="BRUTAL icon" width="160" height="160">
</p>

<h1 align="center">brutal</h1>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-ffde00?style=flat-square&amp;labelColor=111111" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/dependencies-none-9cff3f?style=flat-square&amp;labelColor=111111" alt="No dependencies">
  <img src="https://img.shields.io/badge/build-none-29d3ff?style=flat-square&amp;labelColor=111111" alt="No build step">
  <img src="https://img.shields.io/badge/themes-light%20%2B%20dark-ff5c8a?style=flat-square&amp;labelColor=111111" alt="Light and dark themes">
</p>

<p align="center">A generic, reusable neo-brutalist style kit: a CSS library for people and a skill for AI agents.</p>

- **Helps, does not impose.** Cascade layers: your CSS always wins. Frames on media, navigation styles and layout are opt-in.
- **Light and dark**, with text colors that follow the fill they sit on.
- **No build step, no dependencies.**

## Use it by hand

Copy `brutal/assets/` into your project:

```html
<link rel="stylesheet" href="assets/brutal.css">
<script src="assets/behaviors.js" defer></script> <!-- optional -->
```

```html
<div class="nb-card nb-tone-primary">
  <h3>Hello</h3>
  <a class="nb-btn" href="#">Read more</a>
</div>
```

| File | Contents | Needed |
|---|---|---|
| `tokens.css` | colors, spacing, shape, motion | always |
| `base.css` | plain HTML elements | optional |
| `components.css` | layout, cards, buttons, forms, navigation, tones | optional |
| `overlays.css` | modal, drawer, dropdown, popover, tooltip, toast | optional |
| `patterns.css` | window, terminal, code editor, chat | optional |
| `brutal.css` | imports all of the above | shortcut |

`brutal.css` uses `@import`. For production, concatenate the files (tokens first) to save requests.

## Use it as an agent skill

Install the `brutal/` folder where your agent loads skills (for Claude Code: `.claude/skills/brutal/`), or zip it and upload it where skills are supported. Then ask for a neo-brutalist restyle.

## Documentation

- [Skill and design rules](brutal/SKILL.md)
- [Components](brutal/references/components.md)
- [Theming](brutal/references/theming.md)
- [Custom components](brutal/references/custom-components.md)
- [Porting to other stacks](brutal/references/porting.md)

## Examples

- `index.html`: a fictional print shop. Its identity and layout live in `demo/demo.css`.
- `components.html`: component gallery.

Serve locally with `python3 -m http.server` (video captions do not load from `file://`).
