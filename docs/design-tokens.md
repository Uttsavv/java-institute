# Design tokens

The app's colours come from one place: the `@theme` block in `src/styles.css`. The palette is
Tokyo Night Storm, and the code panel uses Shiki's `tokyo-night` theme to match.

Use the semantic utilities in components. Don't use raw hex values, `white`/`black` opacities or
Tailwind palette colours like `red-400`.

| Role | Utilities | Value |
| --- | --- | --- |
| Page and panels | `bg-sunken`, `bg-canvas`, `bg-surface`, `bg-raised`, `bg-highlight` | #1b1e2d → #2f354f |
| Text | `text-fg`, `text-fg-muted`, `text-fg-subtle`, `text-fg-faint` | #c0caf5, #a9b1d6, #737aa2, #565f89 |
| Lines | `border-line-subtle`, `border-line`, `border-line-strong` | #292e42, #3b4261, #545c7e |
| Primary action | `bg-primary text-primary-fg` | #7aa2f7 on #1b1e2d |
| Status | `text-success-fg`, `text-warning`, `text-danger`, `text-info`, `text-magenta`, `text-orange` | Tokyo Night accents |
| Completion | `var(--color-success)`, `-mid`, `-bright` | teal → green |

`white` and `black` are remapped to `fg` and `canvas`, so a stray `text-white` still fits the theme.
Inline styles that need a translucent foreground use `rgba(192, 202, 245, a)`, which is `fg` with an
alpha value.

To change the theme, edit the `@theme` values and the Shiki theme in
`src/lib/animated-code/animation/compile/highlight.ts`. Then run `bun narrate build --published`
so lesson code picks up the new syntax colours, and update the hashes in
`src/lib/content/lessons.test.ts`.

## Themes

`src/lib/theme.ts` defines three themes (Monochrome, Tokyo Night, Night Owl; the id of Monochrome is `original`) and two modes (dark, light).
Monochrome dark is the default and lives in `@theme`. The other five pairs override the same variables
under `:root[data-theme="<id>"][data-mode="<mode>"]` in `src/styles.css`.

Lesson code is highlighted at build time with all six Shiki themes: github-dark/light, tokyo-night,
a derived Tokyo Night Day (`tokyo-night-day.ts`), and night-owl/night-owl-light. A token's colour is
stored as `c0|...|c5` in `CODE_VARIANTS` order, and `.token-themed` picks the colour for the active pair.

To add a theme:

1. Add it to `THEMES` and `PALETTES`.
2. Add one CSS block per mode.
3. Add its Shiki themes to `VARIANT_THEMES` in `highlight.ts`.
4. Extend the `.token-themed` rules.

Then review it with the screenshot script described in the thread notes. Inline styles must use
`var(--color-*)` or `color-mix(..., var(--color-fg) N%, transparent)`, never raw values, so that
every theme stays legible.

## Contrast rules

`src/lib/contrast-rules.json` sets the minimum WCAG contrast for every text, line and accent token,
measured against each surface it sits on. For example, `fg-subtle` needs 4.5:1 and `line` needs 1.7:1.
`src/lib/contrast.test.ts` fails if any theme breaks a rule. `python3 scripts/tune-contrast.py`
nudges colours until they pass.

Menus and popovers use `bg-surface` with a `border-line-strong` edge and a shadow, so they stand out
from the page in every theme. In light mode the word being read has no glow, and the words not yet
read are dimmed less.
