# Self-custodial Bitcoin wallet research

Question: could Biggo become its own self-custodial Bitcoin wallet, without
handing sats to a mint?

Short answer: **yes, you can build a self-custodial wallet.** The hard part is
not the wallet; it is keeping the **claim-first link** UX. That combination is
not a solved product today. You have to choose which property matters more.

## What "own wallet" actually means

A wallet is not just a UI. You are taking responsibility for:

- **Keys** — BIP39/BIP32, descriptors, secure storage, passphrases, hardware
  signing.
- **Chain data** — Esplora/Electrum/compact block filters, sync, reorgs, UTXO
  tracking.
- **Transactions** — coin selection, fee estimation, RBF/CPFP, PSBT, signing,
  broadcast.
- **Backups** — seed, descriptors, and (for Lightning) channel state.
- **Lightning** — channels, inbound/outbound liquidity, LSPs, routing,
  watchtowers, async payments.
- **UX** — onboarding, recovery, fiat display, activity, support.
- **Operations** — upgrades, monitoring, security, incident response.

Using an SDK removes most protocol work. It does not remove the product,
security and support work.

## The current stacks

| Stack | What it gives you | Custody / trust | Best for |
|---|---|---|---|
| **BDK** (`bdk_wallet` 3.x) | Descriptor-based on-chain wallet, PSBT, coin selection, Esplora/Electrum/CBF sync. Bindings for Swift, Kotlin, Android, JVM, Python, React Native, Dart, WASM. | Self-custody. | On-chain wallets, savings, hardware signing. |
| **LDK Node** (v0.7.x) | A ready-to-go self-custodial Lightning node built on LDK + BDK. Splicing, async payments, BOLT12, LSPS2 JIT channels. Swift, Kotlin, Python, Flutter, React Native bindings. | Self-custody. You run the node; you manage liquidity (LSPs help). | A real self-custodial Lightning wallet. ZEUS v13 ships it. |
| **Breez SDK (Spark)** | Nodeless Lightning/Spark, Lightning addresses, LNURL, on-chain, stable balance, passkey login, fiat on-ramps. Kotlin, Swift, JS, React Native, Flutter, Go, Python, C#, WASM. | Breez calls it non-custodial: keys/signing are local, but Spark operators co-sign transfers; unilateral exit to Bitcoin. Greenlight and Liquid implementations are deprecated. | Fastest consumer-grade UX with less liquidity work. |
| **Bark / Ark** | Ark protocol: self-custodial, client-server, VTXOs, no channels or liquidity. Pay Ark, Lightning and on-chain from one balance. Mainnet live in 2026; still early. | Self-custody with an Ark server; unilateral exit. VTXOs expire and need refresh. | Self-custody without channel management, newest UX. |
| **Fedimint SDK** | Federated ecash, Lightning and on-chain. Rust plus Kotlin/Swift/React Native/browser (WASM) SDKs. | **Federated custody** — a group of guardians, not self-custody. | Community custody, ecash-style notes. |
| **Cashu** | Mint-issued ecash, bearer tokens, claim-first links. | Custodial mint. | The claim-first link experience, with a trust trade-off. |

Licenses are permissive (BDK and LDK are MIT/Apache; Breez, Bark and Fedimint are
open source). Always check the current license and release status.

## The claim-first problem

This is the crux. The original Biggo idea — open a link, claim money, no
account, no bitcoin knowledge — needs someone to hold the funds until the
recipient claims them.

- **Self-custodial Lightning**: the recipient needs an invoice or a Lightning
  address, and a wallet. BOLT12 offers and async payments reduce the online
  requirement, but there is still no bearer link. The sender cannot leave sats
  in a link that a stranger can claim.
- **Ark**: payments are coordinated by an Ark server; a VTXO is not a bearer
  string you can paste into a chat. The recipient needs an Ark wallet.
- **On-chain**: a pre-signed PSBT gift link is possible, but the recipient needs
  a Bitcoin wallet, fees are involved, and it is not instant or small-payment
  friendly.
- **Fedimint / Cashu**: ecash notes *are* bearer. Claim-first works, but you are
  back to federated or mint custody.
- **Breez/Spark**: Lightning addresses and LNURL-withdraw links exist, but an
  LNURL-withdraw link is typically held by a service until claimed, not by the
  sender's self-custodial wallet.

**There is no mature, trustless, claim-first bearer link on Bitcoin today.**
Cashu fills that gap by introducing a mint. If you reject the mint, you have to
relax claim-first, or accept a federated/ custodial service.

## Platform choice

- **Native mobile** (Swift, Kotlin, React Native, Flutter) is the best fit for
  self-custodial keys, secure enclave/keystore, and LDK/Bark/Breez bindings.
- **PWA / browser** is possible:
  - BDK has WASM (used by MetaMask’s Bitcoin snap).
  - Breez SDK ships a WASM build.
  - Fedimint has a browser WASM SDK.
  - A self-custodial Lightning node in the browser is still limited; keeping
    keys in a browser is a higher-risk model.
- **Desktop** is easiest for BDK/LDK, but not the audience Biggo is targeting.

If Biggo’s first user is a friend on a phone, native or a strong PWA with a
native signer is the realistic path.

## What I would build

### Path A — most self-sovereign (recommended if self-custody is the line)

**LDK Node + BDK, native mobile.**

- LDK Node gives a real self-custodial Lightning node and an integrated BDK
  on-chain wallet.
- Use an LSP with LSPS2 for just-in-time inbound liquidity, so the user does not
  manage channels.
- BOLT12 offers and async payments improve the receive UX; BOLT11 and Lightning
  addresses work today.
- No claim links. Receive is an address/invoice/QR; send is scan/paste.
- More work: liquidity, channel backups, fees, mobile lifecycle.

### Path B — fastest consumer UX

**Breez SDK (Spark).**

- Passkey login, seedless onboarding, Lightning addresses, stable balance, fiat
  on-ramps, WASM and mobile bindings.
- Much less liquidity work than running a node.
- The trust model is Spark operators co-signing transfers, with unilateral exit.
  It is not the same as running your own Lightning node.
- Still no bearer claim link.

### Path C — newest self-custody UX

**Bark / Ark.**

- Self-custodial, no channels, no liquidity, cheap instant payments, Lightning
  interoperability.
- Mainnet is live but the ecosystem is young; Ark server dependency, VTXO
  expiry/refresh, and fewer wallets.
- Still no bearer claim link.

### Path D — on-chain only

**BDK.**

- The simplest and most mature self-custodial wallet.
- Fine for savings and larger payments, not for coffee or instant links.
- On-chain fees and confirmation times are the UX.

### Path E — keep claim-first

**Fedimint, Cashu, or a licensed custodian.**

- Bearer ecash notes and claim links.
- Federated or mint custody, not self-custody.
- This is the current Biggo prototype; it is the opposite trade-off.

## Concrete Biggo MVP (self-custodial)

1. **Pick the path**: A (LDK Node) for sovereignty, B (Breez) for speed, C
   (Bark) for newest UX. Do not mix all three.
2. **Platform**: React Native or Flutter for mobile; PWA only if you accept the
   browser key model.
3. **Onboarding**: create wallet, passkey unlock, seed backup (or Breez passkey
   seedless onboarding).
4. **Home**: fiat balance, Send, Receive, activity.
5. **Receive**: Lightning address + invoice/QR; on-chain address via BDK.
6. **Send**: scan/paste invoice or address, amount, review fee, send.
7. **Backup/recovery**: seed export, encrypted backup, restore flow.
8. **Testnet first**: signet/testnet4, then small mainnet amounts.
9. **No claim links in v1.** If claim-first is essential, it becomes a separate
   custodial/federated product.
10. **Validate with 5 people** before adding features.

## Risks and ongoing costs

- **Key loss** is permanent. Passkeys help, but recovery must be designed.
- **Phishing and address swapping** are real; show the recipient and amount.
- **Lightning liquidity** is ongoing if you run a node; LSPs help but cost money.
- **Channel backups** are critical; a stale backup can lose funds.
- **Fees** are unpredictable; show them before confirming.
- **Security** is a process: audits, dependency updates, incident response.
- **Support** is a product feature; self-custody means the user is the last line
  of defense.
- **Regulation** is lighter for non-custodial software, but fiat on/off-ramps and
  any custody still trigger it.

## Projects worth studying

- **BDK Devkit Wallet** and **BDK Swift Example Wallet** — reference on-chain
  wallets.
- **ZEUS v13** — mobile LDK Node, graduated wallet, device migration.
- **Phoenix** — self-custodial Lightning UX and liquidity.
- **Breez / Glow** — Breez SDK/Spark consumer wallet.
- **Noah** — Ark wallet built on Bark.
- **Fedi / Conduit / Vipr** — Fedimint clients.
- **BlueWallet / Sparrow / Muun** — wallet UX and coin control.

## Decision checklist

- Is **self-custody** non-negotiable? If yes, drop or defer claim-first.
- Is **claim-first** non-negotiable? If yes, accept a custodian/federation.
- Do you want **native mobile** or **PWA**? Native is safer for keys.
- Are you ready for **Lightning liquidity** and channel backups? If not, Breez
  or Ark, not LDK.
- Is **Ark** mature enough for your risk tolerance? If not, LDK/Breez.
- Do you want to run **your own node** or rely on an LSP/operator? This is the
  trust decision.

## Bottom line

You can absolutely build your own Bitcoin wallet. The mature path is **BDK for
on-chain**, **LDK Node for self-custodial Lightning**, or **Breez/Ark for a
lighter UX**. The part that does not survive is the **self-custodial claim
link**. If you want that magic, someone has to custody the pending funds.

Choose the constraint that matters most, then build the simplest wallet that
honors it.

## Sources

- [Bitcoin Dev Kit](https://bitcoindevkit.org/) — bdk_wallet 3.x, bindings, WASM.
- [LDK Node](https://github.com/lightningdevkit/ldk-node) — v0.7.x, mobile bindings, async payments.
- [Breez SDK](https://docs.breez.technology/) — Spark implementation, passkeys, WASM.
- [Bark / Ark](https://second.tech/) — self-custodial Ark wallet and server.
- [Fedimint SDK](https://sdk.fedimint.org/) — federated ecash clients.
- [Cashu](https://cashu.space/) — the custodial claim-first comparison.
