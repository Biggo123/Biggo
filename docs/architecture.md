# Architecture

## Shape

No backend. A static React app talks to a Cashu mint, stores the wallet in the
browser, and asks a price provider for a fiat estimate.

```text
React views
  └─ AppProvider (src/state.tsx)
       ├─ Coco v2  manager.ops.*     send / receive / mint
       │    └─ cashu-ts + IndexedDB  proofs, counters, quotes, recovery
       └─ price adapter              Coinbase -> Mempool -> cache -> fallback
```

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| UI | React 19 + TypeScript + Vite | Small, static, PWA-ready. |
| Wallet engine | Coco v2 (`@cashu/coco-core`, `coco-react`, `coco-indexeddb`) | Durable send/receive/mint, proof storage, counters, quote lifecycle, recovery. |
| Protocol | cashu-ts (under Coco) | Cashu tokens, blind signatures, mint/melt/swap. |
| Storage | IndexedDB via Coco's adapter | Proofs, counters, keysets, operations and quotes survive reloads. |
| Price | Coinbase, Mempool fallback | The de facto Cashu-wallet pattern; display only. |
| Styling | Denominate design system | Shared tokens, fonts, layers and themes. |

## Data flow

### Claim a link

```text
link token
  -> AppProvider.claim(token)
  -> manager.ops.receive.prepare({ token })
  -> manager.ops.receive.execute(prepared.id)
  -> IndexedDB proofs
  -> balance refresh
```

The recipient does not sign up. Coco creates the device wallet from the seed
getter on first use. A token from another mint is rejected with a plain message
before Coco touches it; the user is never asked to pick a mint.

### Send a link

```text
amount in fiat
  -> rate (sats per unit)
  -> manager.ops.send.prepare({ mintUrl, amount: sats })
  -> manager.ops.send.execute(prepared.id, { memo })
  -> getEncodedToken(token)
  -> #/claim/<token>
```

### Add test money

```text
manager.quotes.mint.create({ mintUrl, method: 'bolt11', amount })
  -> manager.ops.mint.prepare({ quote, amount })
  -> checkPayment / finalize
  -> IndexedDB proofs
```

The test mint's fake wallet auto-pays the quote, so this works without a
Lightning node.

## Key files

| File | Responsibility |
| --- | --- |
| `src/lib/coco.ts` | Coco config: IndexedDB repo and seed getter. |
| `src/state.tsx` | Balance, claim, send, test top-up, price. |
| `src/lib/price.ts` | Coinbase primary, Mempool fallback, cache, `asOf`. |
| `src/views/` | Welcome, Home, Send, Claim. |
| `src/components/` | UI primitives and the theme toggle. |
| `src/styles.css` | Denominate tokens, layers, components and themes. |
| `src/config.ts` | Mint, currency, fallback rate, top-up size. |

## Boundaries

- **One mint, no picker.** Coco is configured with a single trusted mint; there
  is no mint selector. See [mints.md](mints.md).
- **Coco owns wallet state.** We do not hand-roll proof storage, counters or
  operation recovery.
- **cashu-ts owns the protocol.** We do not reimplement the crypto.
- **The price adapter is display-only.** A real fiat on-ramp must supply the
  settlement quote.
- **Denominate is design-only.** No code, worker, data or architecture is
  imported from it.

## Known limits

- Test network only; no real money.
- One mint, one currency.
- The device seed is in `localStorage` (demo).
- No save/recover after a claim.
- No cash-out, activity history, P2PK or passkeys yet.
- Single active device; two tabs can race.

## Future seams

- Passkey `seedGetter` (WebAuthn `prf` → HKDF → seed, or encrypted seed).
- Activity screen over Coco history.
- Melt/cash-out through `manager.ops.melt`.
- P2PK send targets.
- A small price proxy if direct provider calls become a problem.
