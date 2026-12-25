# Theming

Override variables in the project's own stylesheet (unlayered CSS wins).

```css
:root {
  --nb-primary: light-dark(#b9a2ff, #c4b1ff);  /* brand color */
  --nb-bw: 2px;              /* quieter borders */
  --nb-shadow-md: 4px;
  --nb-radius: 6px;          /* softer variant */
  --nb-radio-radius: 0px;    /* square radios */
  --nb-font-display: "Archivo Black", sans-serif;
}
```

## Variables
- Neutrals: `--nb-bg`, `--nb-surface`, `--nb-surface-alt`, `--nb-surface-info`
- Theme text and lines: `--nb-theme-ink`, `--nb-theme-ink-muted`, `--nb-theme-border`, `--nb-theme-link`, `--nb-shadow`
- Accents: `--nb-primary`, `--nb-secondary`, `--nb-accent`, `--nb-success`, `--nb-warning`, `--nb-danger`, `--nb-on-accent`
- Contextual (read these inside components; set the `theme-*` ones to re-theme): `--nb-ink`, `--nb-ink-muted`, `--nb-ink-inverse`, `--nb-border`, `--nb-link`
- Shape: `--nb-bw`, `--nb-bw-thin`, `--nb-radius`, `--nb-shadow-sm|md|lg`
- Space: `--nb-space-1`…`7`. Motion: `--nb-fast`, `--nb-slow`, `--nb-ease`

Override the theme-aware variables on `:root, [data-theme]` if the page uses `data-theme` on a subtree.

Accents must be light enough for `--nb-on-accent` text (4.5:1). With a dark brand color, keep it for decoration and use a lighter tint as the fill.

## Editor and terminal colors
Both read the `--nb-code-*` tokens and stay dark in either page theme. The default is **Sunset**, a Helix theme by Egor Afanasin (https://github.com/pithecantrope/sunset).

`--nb-code-comment` (#777) and `--nb-code-wine` (#775599, operators) are faithful to the theme but fall below 4.5:1 on the background. For strict contrast:

```css
:root { --nb-code-comment: #8a8a8a; --nb-code-wine: #a585c9; }
```

To use another theme, override the tokens; the names follow Sunset's palette, so map by role (`sun` keywords, `grass` strings, `peach` functions...).

## Light and dark
- Default: follows the operating system.
- Force: `data-theme="light"` or `"dark"` on `<html>` or any subtree (for example an always-dark footer).
- Light-only site: `:root { color-scheme: light; }`
- Class-based themes: `.dark { color-scheme: dark; }` and add `.dark` to the `:where(:root, [data-theme])` selector in `tokens.css`.
