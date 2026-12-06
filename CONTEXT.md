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

## Principles for this build

1. **A link is the money.** If it can't be sent in a chat, it isn't done.
2. **No jargon in the main flow.** Protocol words live in an optional explainer.
3. **Claim first, account later.**
4. **Fiat on screen**; sats are a technical detail.
5. **One honest sentence** about who holds the money and what happens if they fail.
6. **Small amounts, hard caps, no savings.**
7. **Ship the receive → pass-on loop** before anything else.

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

## Current build (Milestone 1)

- Standalone Vite + React + TypeScript app.
- Cashu test mint (`testnut.cashu.space`), fake sats, no cash-out yet.
- **Claim-first device account**: claiming creates a local key and stores the
  money; no sign-up.
- **Send** creates a bearer link; the recipient can claim with no account.
- Fiat display via a live BTC price with a fallback rate.

## Open questions

- **Save/recover** after claiming: the device key is currently local-only.
- **Cash-out**: who provides the fiat off-ramp, and what is the regulatory model.
- **P2PK-locked links** (NUT-11) so a forwarded link can't be claimed by someone
  else.
- Whether this stays a circle pilot or becomes a product with a specific wedge.
