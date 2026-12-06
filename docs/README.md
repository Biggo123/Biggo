# Documentation

The repository follows the same broad shape as the Cashu wallets: a short root
README, a `docs/` folder for the thinking, and `.github/` for CI and templates.

| Document | What it covers |
| --- | --- |
| [Architecture](architecture.md) | Stack, data flow, key files, known limits. |
| [Design system](design-system.md) | Denominate tokens, fonts, layers and themes. |
| [Mints](mints.md) | What a mint is, why wallets show a list, and Biggo's one-mint policy. |
| [Mint landscape](mint-landscape.md) | The largest and most-reviewed mints, with the caveats. |
| [Self-custodial wallet research](self-custody-wallet-research.md) | BDK, LDK Node, Breez/Spark, Ark and Fedimint — and why claim-first is the hard part. |
| [Security model](security-model.md) | Mint custody, seed storage, passkeys, testnet. |
| [UX baseline](ux-baseline.md) | 15 wallets reviewed, patterns to borrow and avoid. |
| [Price feed](price-feed.md) | Where the fiat estimate comes from. |
| [Roadmap](roadmap.md) | What is next, and what is deliberately out of scope. |

The product context lives in [../CONTEXT.md](../CONTEXT.md) and the working rules
for agents in [../AGENTS.md](../AGENTS.md).
