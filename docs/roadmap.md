# Roadmap

The order is deliberate: each step makes the previous one safer or more useful.
Do not skip ahead to features that make the first loop harder to trust.

## Now — Milestone 1

- Claim-first links on a Cashu test mint.
- Send a bearer link; claim without an account.
- Fiat-first balance and test top-up.
- Coco wallet engine with IndexedDB persistence.
- Denominate design system, light/dark/dim.

## Next

1. **Save/recover after claim.** A claimed balance should not be device-bound
   forever. Introduce the passkey account layer and an export path.
2. **Activity.** A single feed of sends, receives and claims with states.
3. **Cash-out.** Melt to a Lightning address or invoice, so the money can leave
   the ecash wallet.
4. **P2PK-locked links (NUT-11).** Make a forwarded link unclaimable by anyone
   else.
5. **Deploy.** A static PWA on Cloudflare Pages; no rewrite rules with hash
   routing.

## Later

- Multiple mints, with one trusted default.
- Nostr / NIP-05 names for “send to @alice”.
- NFC tap-to-pay for in-person use.
- Merchant acceptance (Numo/BTCNutServer) for a local pilot.
- An optional reusable payment request (NUT-18) instead of one-shot links.

## Not planned for v1

- Social feed, gamification, streaks or confetti.
- A five-tab consumer app.
- A mint picker in the first run.
- A seed phrase as the first onboarding task.
- Real-money custody without a licensed partner.
- Reusing Denominate's code or worker; the design system is the only shared
  asset.

## Success signals

- A non-bitcoiner can claim and pass on money unaided.
- Time to first claim under 60 seconds.
- Few support contacts per 100 users.
- Zero loss events per 1,000 claims.
- A second payment within a week is the strongest retention signal.
