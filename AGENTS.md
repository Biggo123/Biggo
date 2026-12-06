# AGENTS.md — step1

The working title is a placeholder. The project is a **money app for people who
own zero bitcoin**: a link *is* the money, claiming needs no account, and the
screen shows fiat.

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
- **State the trust plainly.** A balance is a claim on a mint, not a deposit.
  Say it in one sentence at the right moment.
- **Small amounts, hard caps.** This is a pilot for friends and family, not a
  savings product.
- **Testnet only for now.** No real money until there is a licensed fiat
  on/off-ramp and a clear liability model.

## Login

Use **passkeys** (WebAuthn; Google / Apple platform authenticators), never
passwords. Keep the claim-first rule: passkeys are offered after the money is
claimed, not before. The wallet seed must be recoverable — prefer WebAuthn `prf`
→ HKDF → seed; otherwise a passkey-gated encrypted seed plus an export code.
Wire it through Coco's `seedGetter`, not the UI.

## Commands

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # -> dist/
```

## Architecture

- `src/lib/wallet.ts` — the only file that imports `@cashu/cashu-ts`.
- `src/lib/store.ts` — device seed + encrypted proofs + NUT-13 counters.
- `src/state.tsx` — session, claim, send, test top-up.
- `src/views/` — Welcome, Home, Send, Claim.
- `src/config.ts` — mint, currency, fallback rate, top-up size.

## Current state

Milestone 1 is built and passes typecheck/build: claim-first links on a Cashu
test mint, fiat-first, no account. Test money only; no cash-out yet.

## Next

1. Test the receive → pass-on loop with real non-technical people.
2. Save/recover flow after a claim.
3. P2PK-locked links (NUT-11).
4. A real fiat on/off-ramp decision (and its regulatory cost).
