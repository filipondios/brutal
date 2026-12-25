# Building a component the library does not have

## Recipe
1. **Anatomy.** List the parts (frame, header, body, items, status) and states (hover, active, selected, focus, disabled, error, empty, loading).
2. **Elevation.** Decide one thing per part:

   | Role | Treatment |
   |---|---|
   | Floating (modal, menu, toast) | border + `--nb-shadow-lg`/`md` |
   | Block (card, panel, window) | border + `--nb-shadow-md` |
   | Control (button, input) | border + `--nb-shadow-sm`; input lifts on focus |
   | Inside another block (row, tab, toolbar item) | thin divider, no shadow |

3. **Color.** Neutral surface by default. Accent only for title bar, selection or primary action.
4. **States without new colors.** Selected: accent fill or a thick inset bar. Disabled: dashed border and lower opacity. Error: `--nb-danger` plus text or icon, never color alone.
5. **Set the context.** A part with its own background must set its text color too.
6. **Check** both themes, keyboard use, narrow width, long content.

## Template
```css
@layer nb.patterns {
  .nb-thing {
    --nb-ink: var(--nb-theme-ink);
    --nb-ink-muted: var(--nb-theme-ink-muted);
    --nb-border: var(--nb-theme-border);
    --nb-link: var(--nb-theme-link);
    background: var(--nb-surface);
    color: var(--nb-ink);
    border: var(--nb-bw) solid var(--nb-border);
    border-radius: var(--nb-radius);
    box-shadow: var(--nb-shadow-md) var(--nb-shadow-md) 0 var(--nb-shadow);
  }
  .nb-thing__header { border-bottom: var(--nb-bw) solid var(--nb-border); background: var(--nb-primary); color: var(--nb-on-accent); }
  .nb-thing__item + .nb-thing__item { border-top: var(--nb-bw-thin) solid var(--nb-border); }
  .nb-thing__item[aria-selected="true"] { background: var(--nb-secondary); color: var(--nb-on-accent); }
}
```

## Third-party widgets
Keep the library's engine; put it inside an `nb-window` and feed it the tokens.

- **xterm.js:** it needs literal colors. Sunset, matching the `--nb-code-*` tokens:
  ```js
  theme: {
    background: "#111111", foreground: "#eeeeee", cursor: "#eeeeee", selectionBackground: "#333333",
    black: "#222222", red: "#ee1111", green: "#66cc33", yellow: "#eeee11",
    blue: "#77aaaa", magenta: "#775599", cyan: "#77aaaa", white: "#eeeeee",
    brightBlack: "#777777", brightRed: "#ee7777", brightGreen: "#aacc77", brightYellow: "#eeee11",
    brightBlue: "#77aaaa", brightMagenta: "#eeaaaa", brightCyan: "#77aaaa", brightWhite: "#ffffff"
  }
  ```
- **CodeMirror / Monaco:** style the outer frame with tokens; use the editor's theme API for the inside, and switch it when the page theme changes.
- **Charts:** flat fills, 2px outlines, no gradients or rounded bars; read colors with `getComputedStyle` on a real element (`light-dark()` values are resolved only through a color property).
- **Date pickers, selects, data grids:** map their CSS variables to `--nb-*`; remove radius and blur shadows.

## Short guides
- **Kanban:** columns are `nb-box nb-box--flat`; cards are `nb-card`; dragged card gets `--nb-shadow-lg` and a slight `rotate`.
- **Command palette:** `dialog.nb-modal`, full-width input on top, list with thin dividers, selected row in secondary.
- **File tree:** no per-row borders; indent with a 2px guide line; selected row in primary.
- **Media player:** `nb-window`; square buttons; track like the range input.
- **Calendar:** grid with thin borders and no gap; today gets a thick inset bar; events are tone badges.
- **Stepper:** square numbered boxes joined by a 3px line; current step in primary.
