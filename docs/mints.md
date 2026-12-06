# Mints

## What a mint is

A mint is the **issuer and custodian of Cashu ecash**. It holds bitcoin, connects
to Lightning, and signs the bearer tokens ("proofs") that a wallet stores. A
token is a claim on that mint. The closest everyday analogy is a prepaid card
issuer: the card is yours, but the balance is a promise from the issuer.

A mint is not a wallet, a Lightning node, or a channel. It is the service that
bridges Lightning and ecash.

## Why a wallet shows a list

Ecash is **mint-specific**. A token from mint A cannot be received into mint B
without a swap, usually over Lightning. Wallets that support several mints show a
list so the user can choose where to mint, receive, or hold.

That list is protocol plumbing. It is also a trust decision that a normal user
is not equipped to make.

## What "OFF" means

A status like **OFF** means the wallet cannot reach that mint, or the mint is
disabled. It does not mean the money is gone. It means that issuer is
unavailable right now.

## Biggo's policy: one mint, no picker

- **One trusted mint** — `DEFAULT_MINT` in `src/config.ts`.
- **No mint selector** in onboarding, home, send, or claim.
- The mint is named only in **"Where's my money?"** and in advanced settings, in
  one plain sentence.
- Links are always created against Biggo's mint.
- A link from another mint is rejected plainly: *"This link is from a different
  service. Biggo can only claim links made with Biggo right now."* The user is
  never asked to evaluate a mint.
- **No "OFF" labels.** If the mint is unreachable, the UI says: "Payments are
  paused. Your money is safe. Try again in a minute."
- Multi-mint is a later, deliberate feature, not a first-run choice.

## Why this is right for v1

- The user cannot assess mint solvency, uptime, fees or jurisdiction.
- A choice with no basis is worse than a sensible default.
- One mint makes claim links interoperable inside the product.
- It keeps the first screen to one balance and two actions.

## The trade-off

One mint is a single custodian and a single point of failure. That is acceptable
for a test-money pilot and not acceptable for savings. The trust line and the
security model must say so plainly.

When Biggo supports multiple mints, it will be behind a **provider/account**
concept, not a raw list of URLs. A future cross-mint claim can offer "Move it to
Biggo" over Lightning, or show the source mint as a separate balance. It must
never silently add an unknown mint.

## Related

- [Mint landscape](mint-landscape.md) — the largest and most-reviewed mints.
- [Architecture](architecture.md)
- [Security model](security-model.md)
- [UX baseline](ux-baseline.md)
