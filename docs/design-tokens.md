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

Themes live in `src/lib/theme.ts` (Tokyo Night Storm, Night Owl). The default values are in `@theme`,
and each other theme overrides the same variables under `:root[data-theme="<id>"]` in `src/styles.css`.
Lesson code is highlighted with every theme at build time: a token's colour is stored as `a|b`, and
the `.token-themed` CSS rule picks the colour for the active theme. To add a theme, add it to
`THEMES`, add a `data-theme` block, add its Shiki theme in `highlight.ts`, and extend `.token-themed`.
