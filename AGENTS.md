# AGENTS.md — Biggo

Biggo is a **money app for people who own zero bitcoin**: a link *is* the
money, claiming needs no account, and the screen shows fiat.

**Read [CONTEXT.md](CONTEXT.md) first.** It records the source of inspiration
(https://cashu.space/) and the design principles.

## The source of inspiration

<https://cashu.space/> — *"Open source ecash for bitcoin. Instant, bearer,
peer-to-peer."* *"Send money like a message."* The product should feel like that
sentence, without the protocol vocabulary.

## Ground rules

- **A link is the money.** If it can't be sent in a chat, it isn't done.
- **No jargon in the main flow.** Never show "ecash", "mint", "proof",
  "Lightning", "sats", "wallet", "invoice". Fiat only.
- **Claim first, account later.** The recipient gets the money before any
  sign-up.
- **One mint, no picker.** The mint is infrastructure. Keep `DEFAULT_MINT` as
  the only trusted mint; never add a mint selector to onboarding, home, send or
  claim. Cross-mint links get a plain rejection for now. See `docs/mints.md`.
- **State the trust plainly.** A balance is a claim on a mint, not a deposit.
  Say it in one sentence at the right moment.
- **Small amounts, hard caps.** This is a pilot for friends and family, not a
  savings product.
- **Testnet only for now.** No real money until there is a licensed fiat
  on/off-ramp and a clear liability model.
- **Use the Denominate design system, and only its design system.** Semantic
  tokens only, Geist/Geist Mono/Source Serif 4, cascade layers, light/dark/dim
  themes. Never hard-code a palette value in a component.
- **Everything else comes from Cashu.** Coco for wallet operations/storage,
  cashu-ts for protocol, cashu.me for UX patterns, cdk/nutshell for a mint,
  Numo/BTCNutServer for merchants. Do not import Denominate code, its worker,
  data, or architecture.
- **Cashu gaps stay thin and local.** Fiat pricing, fiat on/off-ramp, passkeys
  and hosting are app-level adapters with a clear seam, not another project's
  infrastructure.

## Login

Use **passkeys** (WebAuthn; Google / Apple platform authenticators), never
passwords. Keep the claim-first rule: passkeys are offered after the money is
claimed, not before. The wallet seed must be recoverable — prefer WebAuthn `prf`
→ HKDF → seed; otherwise a passkey-gated encrypted seed plus an export code.
Wire it through Coco's `seedGetter`, not the UI.

## Design system

Design-only reference: Denominate (`C:\Users\Victor\Documents\Standardprojekt`).
Do not import its code or infrastructure.

- Source of truth: `styles/00-tokens.css` + `styles/README.md`.
- `src/styles.css` holds the tokens, layers, components and themes for the
  wallet. Fonts live in `public/fonts/`.
- Tokens: warm paper, ink, orange accent; radii, shadows, motion. Use semantic
  tokens (`--color-*`, `--font-*`, `--radius-*`, `--shadow-*`), not raw hex.
- Layers: `tokens, reset, base, layout, components, utilities`.
- Type: Geist for UI, Geist Mono for numbers/labels, Source Serif 4 for titles.
- Themes: light / dark / dim via `data-theme`; `ThemeToggle` cycles and stores.
- Numbers are mono and tabular; one primary action per screen.
- UX baseline: `docs/ux-baseline.md` (15 wallets). Keep the home to one balance,
  Send + Claim, recent activity, and one trust line.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # -> dist/
```

## Architecture

- `src/lib/coco.ts` — Coco config: IndexedDB repo + seed getter.
- `src/state.tsx` — balance, claim, send, and test top-up through
  `manager.ops.*`; no hand-rolled wallet layer.
- `src/lib/price.ts` — Coinbase primary / Mempool fallback, cached with `asOf`;
  see `docs/price-feed.md`. Display-only.
- `src/views/` — Welcome, Home, Send, Claim.
- `src/components/` — UI primitives and `ThemeToggle`.
- `src/styles.css` — Denominate tokens, layers, components, themes.
- `src/config.ts` — mint, currency, fallback rate, top-up size.

## Current state

Milestone 1 is built and passes typecheck/build: claim-first links on a Coco-
backed Cashu test mint, fiat-first, no account. Theme system and Denominate
design tokens are in place. Test money only; no cash-out yet.

## Next

1. Test the receive → pass-on loop with real non-technical people.
2. Save/recover flow after a claim.
3. P2PK-locked links (NUT-11).
4. A real fiat on/off-ramp decision (and its regulatory cost).
