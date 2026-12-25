# Components

Plain elements (headings, forms, tables, `details`, `dialog`, code...) are styled by `base.css` with no classes. Live examples: `components.html` in the repository.

## Tones
`nb-tone-primary | secondary | accent | success | warning | danger`
Add to `nb-box`, `nb-card`, `nb-btn`, `nb-badge`, `nb-alert`, `nb-stat`, `nb-toast`. A tone also re-points text, link and border colors for everything inside, so nesting stays readable. Never set only a background color by hand.

## Layout (`components.css`)
| Class | Purpose | Variables |
|---|---|---|
| `nb-container` | centered page width | |
| `nb-stack` | vertical rhythm | `--nb-gap` |
| `nb-cluster` | wrapping row | `--nb-gap` |
| `nb-grid` | responsive columns | `--nb-gap`, `--nb-min` |

## Containers and actions
| Class | Notes |
|---|---|
| `nb-box`, `nb-box--flat` | bordered block |
| `nb-card` + `nb-card__footer` | flex column; use `<a class="nb-card">` for a clickable card |
| `nb-frame` | border and shadow for any image or media |
| `nb-btn` + `--sm --lg --icon` | `aria-busy="true"` shows a spinner; `aria-pressed="true"` stays down |
| `nb-badge`, `nb-badge--solid` | labels and tags |

## Forms
```html
<div class="nb-field">
  <label for="e">Email</label>
  <input id="e" type="email" aria-invalid="true" aria-describedby="e-err">
  <span class="nb-error" id="e-err">Enter a valid email.</span>
</div>
<label class="nb-check"><input type="checkbox" class="nb-switch" role="switch"> Notifications</label>
```
Also `nb-hint` for help text.

## Navigation and data
- `nb-header` sticky bar, `nb-nav` link row (`aria-current="page"` marks the active link), `nb-skip-link`
- `nav.nb-breadcrumbs > ol`, `ul.nb-pagination` (put `nb-btn` on the links), `nb-menu` button list
- `nb-table-wrap` around wide tables, `nb-stat` (`__value`, `__label`), `nb-avatar`, `nb-empty`
- `nb-alert` (add `role="alert"` only for urgent messages)
- Meter: `<div class="nb-meter nb-meter--warning" role="meter" aria-label="Disk use" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68" style="--nb-value: 68%"></div>` (`--warning`, `--danger`)
- `nb-spinner`, `nb-skeleton`, `<progress>` without `value`, `nb-enter` entrance animation

## Tabs
```html
<div class="nb-tabs">
  <div role="tablist" aria-label="Settings">
    <button role="tab" id="t1" aria-controls="p1" aria-selected="true">General</button>
    <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">Advanced</button>
  </div>
  <div role="tabpanel" id="p1" aria-labelledby="t1">…</div>
  <div role="tabpanel" id="p2" aria-labelledby="t2" hidden>…</div>
</div>
```

## Overlays (`overlays.css`, `behaviors.js`)
```html
<button class="nb-btn" data-nb-open="m">Open</button>
<dialog id="m" class="nb-modal" aria-labelledby="m-t">
  <div class="nb-modal__header"><h3 id="m-t">Title</h3>
    <button class="nb-btn nb-btn--sm" data-nb-close aria-label="Close">✕</button></div>
  <p>Body</p>
  <div class="nb-modal__actions"><button class="nb-btn" data-nb-close>Cancel</button></div>
</dialog>
```
- Drawer: same, with `class="nb-drawer"` (`nb-drawer--left`).
- Dropdown: `<details class="nb-dropdown"><summary>Actions</summary><ul class="nb-dropdown__panel"><li><button>…</button></li></ul></details>`. It is a disclosure list, not an ARIA `menu`.
- Popover: `<button popovertarget="p">` + `<div id="p" popover class="nb-popover">` (centered).
- Tooltip: `<span class="nb-tooltip"><button aria-describedby="tip">?</button><span role="tooltip" id="tip">Text</span></span>`
- Toast: `nbToast("Saved", { tone: "success" })`. Use `duration: 0` for messages that need action.

In a framework, keep the classes and drive open state with the framework instead of `behaviors.js`.

## Patterns (`patterns.css`)
- Window: `nb-window` > `nb-window__bar`, `nb-window__body`, `nb-window__status`
- Terminal: add `nb-terminal`; spans `nb-terminal__prompt | path | warning | error | muted | cursor`
- Editor: add `nb-editor`; `nb-editor__tabs`, `ol.nb-editor__code > li` (`is-active`), or a `textarea`; `nb-editor__mode` chip for the status bar; syntax `nb-tok-keyword | return | string | number | constant | function | builtin | macro | type | attribute | tag | variable | self | parameter | property | operator | punctuation | comment`
- Chat: `ul.nb-chat > li.nb-chat__msg` (`--own`)
