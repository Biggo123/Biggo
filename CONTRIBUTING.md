# Contributing

Thanks for taking a look. This is a small, early project; focused changes are
more useful than large ones.

## Setup

Requirements: Node.js 22.4 or newer (see `.nvmrc`) and npm.

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # typecheck + build, the CI gate
```

## Before you open a pull request

- `npm run check` passes.
- The change is one purposeful thing.
- UI copy stays plain: no "mint", "proof", "invoice", "Lightning", "sats" or
  "bitcoin" in the main flow.
- Design uses semantic tokens from `src/styles.css`; no raw hex values in
  components.
- No secrets, no real money, no production mint.

## Where things live

| Area | Location |
| --- | --- |
| Wallet operations and state | `src/state.tsx` |
| Coco configuration | `src/lib/coco.ts` |
| Price adapter | `src/lib/price.ts` |
| Views and flows | `src/views/` |
| Shared UI | `src/components/` |
| Design tokens and themes | `src/styles.css` |
| Product context | `CONTEXT.md` |
| Architecture and docs | `docs/` |
| Agent working rules | `AGENTS.md` |

## Rules of the project

1. **A link is the money.** If it cannot be sent in a chat, it is not finished.
2. **Claim first, account later.** Never put a sign-up in front of the money.
3. **Fiat on screen.** Sats are a technical detail.
4. **One honest trust line.** Say who holds the money and what happens if they
   fail.
5. **Use Cashu first.** Coco for wallet operations, cashu-ts for protocol,
   cashu.me and the other Cashu wallets for patterns. Denominate is a design
   reference only; do not import its code, worker, data or architecture.
6. **Small amounts, testnet only.** No real funds until there is a licensed
   fiat on/off-ramp and a liability model.

## Commits and pull requests

- Keep commits small and descriptive.
- Prefer a short-lived branch: `feat/claim-link`, `fix/price-fallback`.
- In the pull request, explain the user-visible change and what you verified.
- Use the pull-request template; it lists the checks.

## Reporting bugs

Open a GitHub issue with the bug template. Include the browser, the steps, what
you expected, and what happened. Do not include seed phrases, tokens or
personal data.

## Security

Do not open a public issue for a vulnerability. Follow [SECURITY.md](SECURITY.md).
