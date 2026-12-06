# Project context

## Source of inspiration

**https://cashu.space/** — the official Cashu site. This is the reference point
for the project's spirit and language, not just its protocol.

The lines that define the product:

- *"Open source ecash for bitcoin. Instant, bearer, peer-to-peer."*
- *"Send money like a message."*
- *"Tokens are bearer strings of bitcoin … small enough to fit anywhere text
  goes: a chat, a QR, an email, an HTTP header."*
- *"Ecash is a claim on its mint, not a deposit."*
- *"Cashu is a free, open protocol … no company, no token, no treasury."*

### The four parts (the mental model)

1. **Wallets** — hold ecash on your phone.
2. **Mints** — bridge Lightning and ecash; bitcoin in, bitcoin out.
3. **Spec** — every byte in the open, versioned as NUTs.
4. **Tokens** — send money like a message.

## What we take from it

- The core object is a **link or message that is the money**.
- **Instant, final, bearer** — no accounts, no invoices, no settlement delay.
- **Honesty about trust**: a balance is a claim on a mint, not a deposit. We say
  that in plain language; we do not hide it.
- **Openness**: the protocol is public, so the product can be small and legible.

## What we deliberately do differently

- The end user never sees "ecash", "mint", "proof", "Lightning", or "sats".
- **Fiat-first**: the screen says €, not satoshis.
- **Claim-first**: the money arrives before any account exists.
- The pilot is for friends and family who own **zero bitcoin**.

## Dependency policy

- **Design system:** Denominate only — tokens, typography, CSS language, themes.
- **Wallet, protocol, mint, merchant:** the Cashu ecosystem
  (`github.com/cashubtc` and its SDKs). Coco for wallet operations and storage,
  cashu-ts beneath it, reference wallets for UX patterns, cdk/nutshell for a
  mint, Numo/BTCNutServer for merchant acceptance.
- **Do not import Denominate code, its worker, data, or architecture.** The
  design system is a reference, not a platform.
- **Gaps Cashu does not cover** — fiat price display, fiat on/off-ramp, hosting,
  passkey login — stay thin, app-local adapters with an obvious seam. They do
  not justify borrowing another project's infrastructure.

## Design system (mirrored from Denominate)

The wallet uses the same design system as Denominate
(`C:\Users\Victor\Documents\Standardprojekt`), not a separate visual language.
This is a **design-only** dependency.

- **Source of truth:** Denominate `styles/00-tokens.css` and `styles/README.md`.
- **Tokens:** warm paper, ink, Bitcoin-orange accent, hairline borders, soft
  shadows, radii, motion. Semantic tokens only (`--color-*`, `--font-*`, etc.);
  never hard-code a palette value.
- **Type:** Geist (UI), Geist Mono (numbers and micro-labels), Source Serif 4
  (editorial titles). Fonts are copied into `public/fonts/`.
- **Layers:** tokens → reset → base → layout → components → utilities.
- **Themes:** light (default), dark, dim, via `data-theme`; the header toggle
  cycles and persists the choice.
- **Rules:** numbers are mono and tabular; editorial titles are serif; UI is
  sans; one primary action per screen.
- **Wallet additions:** a danger token for errors and a `--wallet-width` of
  560px. Everything else comes from Denominate.

## UX baseline

`docs/ux-baseline.md` is the benchmark: 15 wallets across Cashu, mainstream
payments, and Bitcoin/Lightning. The short version:

- One home, one balance, two actions (Send / Claim or Receive).
- Amount first, fiat-first, big numeric input.
- Recipient by contact, QR, or paste; review before confirm; receipt after.
- Unified activity with pending/complete/failed states.
- Progressive onboarding, claim-first, passkey later.
- One honest trust line; no promos, feeds, or feature sprawl on home.
- Three to five destinations; no multi-mint/Nostr/advanced conditions in v1.

Deliberately rejected: combined Pay/Request toggles, ambiguous Send/Receive
icons, protocol jargon, hidden fees, seed phrase as the first task, gamified
money.

## Principles for this build

1. **A link is the money.** If it can't be sent in a chat, it isn't done.
2. **No jargon in the main flow.** Protocol words live in an optional explainer.
3. **Claim first, account later.**
4. **Fiat on screen**; sats are a technical detail.
5. **One honest sentence** about who holds the money and what happens if they fail.
6. **Small amounts, hard caps, no savings.**
7. **Ship the receive → pass-on loop** before anything else.
8. **One mint, no picker.** The mint is infrastructure, not a user choice.

## Mints (decided)

A mint is the issuer and custodian of ecash. Biggo uses **one trusted mint** and
never shows a mint picker in the main flow. Links are Biggo-mint only; a link
from another mint gets a plain rejection for now. The mint is named only in
"Where's my money?" and advanced settings. See `docs/mints.md`.

## Identity and login (decided, not built yet)

Login should use **passkeys** — the Google / Apple platform passkey flow
(WebAuthn), not passwords. This is a decision to keep in mind for the account
layer, not part of Milestone 1.

Implications to design around:

- **Claim-first still wins.** A recipient must be able to claim money before any
  login. Passkeys are offered *after* the money is theirs ("Save this account"),
  never as a gate in front of the claim.
- **A passkey is authentication, not automatically the wallet key.** The seed
  still has to exist and be recoverable. The best path is WebAuthn's `prf`
  extension: derive the wallet seed from the passkey's PRF output (via HKDF), so
  "the passkey is the account" and it syncs with iCloud Keychain / Google
  Password Manager. Where `prf` is unavailable, fall back to a passkey-gated
  encrypted seed plus an exportable recovery code.
- **Coco's `seedGetter` is the integration point.** Passkey unlock should supply
  the seed to `initializeCoco`; it must not leak into UI code.
- **Recovery must be explicit.** Platform sync is not a backup. Provide an
  export/restore path and say plainly what happens if the passkey is lost.
- **Never hold real value behind a seed in `localStorage`.** Platform keystore
  or an encrypted store, with the passkey as the unlock.

## Price feed

No Cashu SDK provides fiat prices. We follow the de facto Cashu-wallet pattern:
**Coinbase exchange-rates** primary, **Mempool.space** fallback, cached with an
`asOf` timestamp, then the configured fallback. See `docs/price-feed.md`.

This is display-only. A real fiat on-ramp must supply the settlement quote; the
display feed is an estimate, not a tradable rate.

## Current build (Milestone 1)

- Standalone Vite + React + TypeScript app.
- **Wallet engine: Coco v2** (`@cashu/coco-core` + `@cashu/coco-react` +
  `@cashu/coco-indexeddb`) on a Cashu test mint. Durable send/receive/mint
  operations and IndexedDB persistence.
- **Claim-first device account**: claiming creates a local key and stores the
  money; no sign-up.
- **Send** creates a bearer link; the recipient can claim with no account.
- Fiat display via a live BTC price with a fallback rate.
- **Denominate design system** with light/dark/dim themes.

## Open questions

- **Save/recover** after claiming: the device key is currently local-only.
- **Cash-out**: who provides the fiat off-ramp, and what is the regulatory model.
- **P2PK-locked links** (NUT-11) so a forwarded link can't be claimed by someone
  else.
- Whether this stays a circle pilot or becomes a product with a specific wedge.
