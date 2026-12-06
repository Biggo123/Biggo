<div align="center">

# Biggo

**A claim-first Cashu wallet for people who don't own bitcoin.**

[![CI](https://github.com/Biggo123/Biggo/actions/workflows/ci.yml/badge.svg)](https://github.com/Biggo123/Biggo/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)
[![Cashu](https://img.shields.io/badge/protocol-Cashu-f7931a)](https://cashu.space)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646cff)](https://vite.dev)

</div>

> Biggo is a link that is the money: open it, claim it, pass it on. No app
> store, no account, no bitcoin vocabulary.

## Why

Most wallets ask people to understand mints, proofs, seed phrases, channels or
invoices before they can receive €5 from a friend. This project starts from the
other end: a link that *is* the money.

The first user is a friend or family member who owns **zero bitcoin** and never
will. Everything follows from that:

- Fiat on screen, fiat in the copy.
- Claim first, account later.
- One honest sentence about who holds the money.
- Small amounts, test money, no savings.

## Status

**Pre-alpha, test network only.** No real money, no cash-out, and no production
custody. Read [the security model](docs/security-model.md) before using it with
anything you care about.

What works today:

- Claim a link with no sign-up.
- Send money as a bearer link.
- Add test money from a Cashu test mint.
- One trusted mint, no picker.
- Fiat-first display with a live estimate.
- Light, dark and dim themes.

Not built yet: save/recover after claiming, cash-out to a bank, P2PK-locked
links, activity history, passkeys, multi-mint.

## Quick start

```bash
git clone https://github.com/Biggo123/Biggo.git
cd Biggo
npm install
npm run dev
```

Open <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server. |
| `npm run typecheck` | Type-check the app. |
| `npm run build` | Build the static site into `dist/`. |
| `npm run check` | Type-check and build (the CI gate). |
| `npm run preview` | Preview the production build. |

## Try the loop

1. **Get started**.
2. **Add money** — test sats from `testnut.cashu.space`.
3. **Send €10** — copy the link.
4. Open the link in another browser (or a private window) and **claim it**.
5. **Send some on** to pass it forward.

## Architecture

No backend. The browser is the wallet.

```text
React views
  └─ AppProvider (src/state.tsx)
       ├─ Coco v2  manager.ops.*   send / receive / mint
       │    └─ cashu-ts + IndexedDB (proofs, counters, quotes, recovery)
       └─ price adapter            Coinbase -> Mempool -> cache -> fallback
```

- **Coco** (`@cashu/coco-core`, `coco-react`, `coco-indexeddb`) owns wallet
  operations, proof storage, counters, quote lifecycle and crash recovery.
- **cashu-ts** sits underneath Coco and implements the Cashu protocol.
- **No backend** — it is a static PWA. The only network calls are to the mint
  and the price providers.
- **One mint** — `testnut.cashu.space` issues fake sats so the demo works
  without a Lightning node. The mint is infrastructure; there is no picker. See
  [docs/mints.md](docs/mints.md).

Read [docs/architecture.md](docs/architecture.md) for the full data flow.

## Repository layout

```text
.
├── .github/            CI, issue templates, pull-request template, Dependabot
├── docs/               architecture, design system, security, UX, price feed, roadmap
├── public/fonts/       Geist, Geist Mono and Source Serif 4
├── src/
│   ├── components/     UI primitives and the theme toggle
│   ├── lib/            Coco config and the price adapter
│   ├── views/          Welcome, Home, Send, Claim
│   ├── App.tsx         shell and hash routing
│   ├── state.tsx       balance, claim, send and test top-up
│   ├── config.ts       mint, currency, fallback rate
│   ├── format.ts       fiat and sats formatting
│   └── styles.css      Denominate tokens, layers and themes
├── AGENTS.md           working rules for contributors and agents
├── CONTEXT.md          product context and decisions
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

## Docs

| Document | What it covers |
| --- | --- |
| [Architecture](docs/architecture.md) | Stack, data flow, key files, known limits. |
| [Design system](docs/design-system.md) | Denominate tokens, fonts, layers and themes. |
| [Mints](docs/mints.md) | What a mint is and Biggo's one-mint policy. |
| [Mint landscape](docs/mint-landscape.md) | The largest and most-reviewed mints, with the caveats. |
| [Self-custodial research](docs/self-custody-wallet-research.md) | BDK, LDK Node, Breez, Ark and Fedimint — and the claim-first trade-off. |
| [Security model](docs/security-model.md) | Mint custody, seed storage, passkeys, testnet. |
| [UX baseline](docs/ux-baseline.md) | 15 wallets reviewed, patterns to borrow and avoid. |
| [Price feed](docs/price-feed.md) | Where the fiat estimate comes from. |
| [Roadmap](docs/roadmap.md) | What is next, and what is deliberately out of scope. |

## Security and custody

This is a **Cashu wallet**. The mint holds the bitcoin that backs the ecash. A
balance is a claim on the mint, not a deposit. The test mint is for test money
only.

The demo stores the device seed in `localStorage`. That is acceptable for fake
sats and not acceptable for real funds. Passkeys are the planned account layer:
a passkey for authentication, with the seed derived from WebAuthn `prf` output
where available, or a passkey-gated encrypted seed plus an export code.

See [docs/security-model.md](docs/security-model.md) and [SECURITY.md](SECURITY.md).

## Contributing

Contributions are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md). The
short version:

- Keep the UI jargon-free; protocol words belong in an optional explainer.
- Use Cashu ecosystem code and SDKs first.
- Denominate is a design reference only, not a dependency.
- Run `npm run check` before opening a pull request.
- Never commit secrets or use real money.

## License

[MIT](LICENSE).

## Acknowledgements

- [Cashu](https://cashu.space) and the [cashubtc](https://github.com/cashubtc)
  projects, especially [Coco](https://github.com/cashubtc/coco) and
  [cashu-ts](https://github.com/cashubtc/cashu-ts).
- [cashu.me](https://github.com/cashubtc/cashu.me) and the wallets in the
  [UX baseline](docs/ux-baseline.md) for the patterns.
- [Denominate](https://github.com/Biggo123/Denominate) for the design system.
