# Design system

The wallet uses the same design system as Denominate
(`github.com/Biggo123/Denominate`), not a separate visual language.

**This is a design-only dependency.** Do not import Denominate code, its worker,
data or architecture.

## Source of truth

- Denominate `styles/00-tokens.css` and `styles/README.md`.
- Wallet implementation: `src/styles.css`.
- Fonts: `public/fonts/` (Geist, Geist Mono, Source Serif 4; SIL Open Font
  License 1.1).

## Tokens

Two tiers, as in Denominate:

1. **Primitives** (`--dn-*`) — raw palette values.
2. **Semantic** (`--color-*`, `--font-*`, `--radius-*`, `--shadow-*`) — roles
   that components consume.

Never use a primitive or a raw hex value in a component. Use the semantic token.

| Role | Value |
| --- | --- |
| Background | Warm paper `#faf9f7` |
| Surface | White |
| Text | Ink `#1a1a1a` |
| Accent | Bitcoin orange `#f7931a`, strong `#b45309` |
| Borders | Hairline `rgba(26,26,26,.06)` / `rgba(26,26,26,.10)` |
| Radius | 8 / 12 / 16 / 20 / pill |
| Focus | `0 0 0 4px rgba(247,147,26,.18)` |

Wallet additions: a danger token for errors and `--wallet-width: 560px`.
Everything else comes from Denominate.

## Type

| Family | Use |
| --- | --- |
| **Geist** | UI, buttons, navigation. |
| **Geist Mono** | Numbers, balances, micro-labels, timestamps. |
| **Source Serif 4** | Editorial titles and page headings. |

Rules:

- Numbers are mono and `font-variant-numeric: tabular-nums`.
- Editorial titles are serif; UI is sans.
- Micro-labels are mono, uppercase, letter-spaced.
- One primary action per screen.

## Layers

`src/styles.css` declares the cascade order once:

```css
@layer tokens, reset, base, layout, components, utilities;
```

| Layer | Responsibility |
| --- | --- |
| `tokens` | Design decisions only. No element selectors. |
| `reset` | Minimal normalisation. |
| `base` | Document defaults and shared typography. |
| `layout` | Shell, header, footer, content width. |
| `components` | Brand, cards, buttons, forms, balance, actions, badges. |
| `utilities` | Small overrides and reduced-motion. |

## Themes

Light is the default. `data-theme="dark"` and `data-theme="dim"` re-point the
semantic tokens; components never change.

- `ThemeToggle` cycles light → dark → dim.
- The choice is stored in `localStorage` under `step1.theme`.
- `index.html` applies the saved theme before first paint.

## Do / don't

- **Do** use `var(--color-text)`, `var(--font-mono)`, `var(--radius-lg)`.
- **Do** keep the page on warm paper with one orange accent.
- **Do** use hairline borders and soft shadows, not heavy elevation.
- **Don't** add a second accent colour, gradients as decoration, or a neon
  crypto palette.
- **Don't** hard-code a hex value in a component.
- **Don't** use emoji as a primary icon; the mark is a type-led tile.

## Reference

- `src/styles.css` — tokens, layers, components and themes.
- [Denominate design system](https://github.com/Biggo123/Denominate)
- [UX baseline](ux-baseline.md) — how the screens should behave.
