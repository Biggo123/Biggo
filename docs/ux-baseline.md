# Wallet UX/UI baseline

Research for the Step 1 wallet. The goal is not to copy a wallet, but to know
what "good" looks like before we design our own.

**Method:** reviewed 15 wallets from official sites, app stores, product docs,
and published UX critiques. Not every screen was inspected pixel by pixel; where
a finding comes from a review rather than the product itself, it is treated as a
signal, not a fact.

---

## 1. The landscape

### Cashu / ecash wallets

| Wallet | What it does well | Borrow | Watch out |
|---|---|---|---|
| **cashu.me** | Full PWA/native wallet. Clear balance, send/receive, token states, animated QR for large tokens, P2PK, payment requests, mint discovery. | Token-state handling, mint trust signals, animated QR. | Multi-mint density and protocol vocabulary leak into the UI. |
| **Minibits** | Balance across sat/eur/usd with unit tabs; recent transactions; three prominent actions (Send / Scan / Receive) in bottom modals; offline send, P2PK, NFC, Lightning address. | A single action cluster with bottom-sheet choices; offline states; "optimize ecash" as a maintenance action. | Overlapping circular buttons are clever but ambiguous; many advanced toggles. |
| **Nutstash** | Web wallet with multi-mint, Nostr, offline transfers, air-gapped QR. Very explicit that the wallet is not the custodian. | Plain trust copy ("the mint custodies your sats"); QR-first transfers. | Feature density; unmaintained; more a power tool than a first wallet. |
| **eNuts** | Mobile Cashu wallet with multi-mint and Nostr. Its UX discussions are unusually candid: users hesitated between Send and Receive, and "Create invoice" was replaced with "Top up". | One verb per action; "Top up" over "invoice"; test copy with real people. | Ambiguous icons; the Send/Receive pair needs constant disambiguation. |
| **Macadamia** | "Digital cash" positioning; native iOS restraint; home balance + history; mint management; payment requests across mints. | Cash metaphor; calm, native surface; one balance and one history. | Beta; seed-phrase and mint-management concepts still surface. |
| **Sovran** | "Everything app" with one recovery phrase, pay by name/scan/paste, multi-rail receive (Lightning / Unified / Onchain / Cashu), one BIP-321 QR, Coco engine, themes. | Pay by name, unified receive QR, one recovery phrase. | Feature sprawl (social, AI, mesh, maps) is the opposite of a first wallet. |

### Mainstream payment / neobank apps

| Wallet | What it does well | Borrow | Watch out |
|---|---|---|---|
| **Venmo** | Social feed, big bottom **Pay/Request** CTA, contact-first flow, strong brand. | Large primary CTA, contact-first recipient selection, social proof. | Combining Pay and Request causes mistakes; feed noise; weak confirmation feedback. |
| **Cash App** | Bold single-color identity, $cashtag, phone/email onboarding, home is amount + pay/request, scan, dark mode. | One-field onboarding, human handle, huge numeric input, confident hierarchy. | Tab sprawl and a real learning curve for first-time users. |
| **Revolut** | Progressive disclosure, one decision per screen, progress and feedback, personalization, widgets. | One action per screen; show progress; explain sensitive requests. | 28-screen onboarding; feature overload; cognitive load. |
| **Wise** | Five-screen intro, always-available "Get started", send/receive first, fee/rate transparency, amount → recipient → review → status. | Transparency, one concern per step, a real review screen, post-send tracking. | Promotional cards outrank the core action; too many home modules. |
| **Monzo** | Home = accounts + unified activity feed + pots; balance and spend at a glance; customization; dark mode. | Unified activity, glanceable balance, customization later. | "Scrollfest" home; discovery of features is accidental. |

### Bitcoin / Lightning wallets

| Wallet | What it does well | Borrow | Watch out |
|---|---|---|---|
| **Strike** | BTC-only, minimal; buy/send/receive on one screen; Lightning address; send to a username; clear send options. | Username/contact sending, one-screen core, fees shown before confirm. | Fee/speed tiers confuse people; custodial. |
| **Wallet of Satoshi** | Zero-config onboarding (custodial), home = balance + history + Send/Receive; auto-detects QR type; instant Lightning address. | Minimal home, auto-detect on scan, one-tap receive. | Custodial model is not obvious enough; "Amount/Note" vs "Create invoice" confused users. |
| **Phoenix** | Two buttons (Receive / Send); self-custody; liquidity hidden; fee shown before confirm; single-use vs reusable QR; share. | Two-button simplicity, fee transparency, share sheet. | Channel/liquidity concepts surface in settings and error states. |
| **Blink** | Phone-number + OTP onboarding, trial account, BTC and USD balances, Lightning address, merchant POS, map, learn-to-earn. | Phone/OTP onboarding, a stable-unit display, merchant discovery. | Multiple account modes and features add complexity. |

---

## 2. What every good wallet does

These are the consensus patterns, in rough order of importance:

1. **One home, one balance, two actions.** Send and Receive are the primary
   verbs. Everything else is secondary.
2. **Amount first.** A large numeric input with a fiat/unit toggle. People
   think in their own currency.
3. **Recipient by contact, QR, or paste.** Never make someone type a long
   token or address.
4. **Review before confirm.** Show the amount, the recipient, the fee, and what
   the other side will actually get.
5. **Immediate feedback.** A success screen and a receipt, not a silent return
   to home.
6. **Activity with states.** Pending, sent, received, failed, expired. A
   transaction is not done until it is visibly done.
7. **Progressive onboarding.** Deliver value first; delay identity, seed
   phrases, and advanced settings.
8. **Trust made visible.** Who holds the money, what the fee is, what network
   you are on, and what happens if it fails.
9. **Empty states with a next step.** "Add money" or "Send your first link",
   never a blank screen.
10. **Three to five navigation destinations.** More than that is a feature
    catalogue, not a wallet.
11. **System theme support.** Light and dark at minimum; respect the OS.
12. **Share sheet, QR, and clipboard.** The money must be sendable through the
    apps people already use.
13. **No dead ends.** Every error is one sentence and one action.
14. **One primary action per screen.** Secondary actions are visually quieter.
15. **Accessibility as a floor.** Large tap targets, contrast, labels, dynamic
    type, reduced motion.

---

## 3. Anti-patterns we will not copy

- **Combined Pay/Request** as one toggle. It produces the most expensive
  mistake in payments.
- **Ambiguous Send/Receive icons.** If the label and icon do not agree, people
  hesitate.
- **Protocol vocabulary in the main flow.** Mint, proof, invoice, channel,
  liquidity, ecash, satoshi. These belong in an optional explainer.
- **Feature sprawl on home.** Promos, referrals, social feeds, and stats above
  the core action.
- **Hidden or surprising fees.** Show the number before the commitment.
- **No confirmation.** A toast is not a receipt.
- **Multi-mint selection in the first run.** One trusted mint is a feature.
- **Seed phrase as the first task.** It is a recovery tool, not an onboarding
  step.
- **Social feed noise.** Money between two people does not need an audience.
- **Gamification of money.** Streaks, confetti, and "you earned X" toasts
  undermine trust.

---

## 4. Our baseline

### Screen map

| Screen | Job | Primary action |
|---|---|---|
| **Welcome / Claim** | Understand the promise, or receive money from a link | Claim / Get started |
| **Home** | See the balance and the next thing to do | Send |
| **Send** | Enter an amount and choose how to deliver it | Create link |
| **Share / Receipt** | Send the link and confirm what happened | Share / Done |
| **Claim** | Receive money without an account | Claim it |
| **Activity** | See what happened and what is pending | Open a transaction |
| **Settings** | Account, recovery, theme, mint, about | Save / Export |

### Home

- Fiat balance as the hero; sats as a quiet secondary line.
- One primary **Send** action; **Claim a link** / **Add money** as secondary.
- Recent activity directly below.
- One trust line: who holds the money, and whether it is test money.
- No promos, no social feed, no stats grid.

### Send

1. **Amount** — fiat-first, large numeric field, quick chips, available balance.
2. **Delivery** — a link (default), QR, or share sheet. No addresses or
   invoices in the main flow.
3. **Review** — amount, fee, what the recipient gets, and the expiry.
4. **Share** — copy, share sheet, QR.
5. **Receipt** — success, amount, link state, and "send another".

### Claim

1. Open link → **"You've got €10 from Victor."**
2. **Claim it** — no sign-up, no seed phrase.
3. After the money is theirs: **Save this account** (passkey), **Send some on**,
   or **Cash out**.
4. A receipt they can keep.

### Activity

Unified list of sends, receives, and claims. Each row: direction, counterparty
or link, amount in fiat, secondary unit, state, and time. Pending items are
muted; completed items are final. No filters in v1.

### Settings

Account and passkey, recovery/export, theme (light/dark/dim), mint/trust, about,
and the test-money disclosure. Nothing else.

### What is deliberately absent in v1

Multi-mint, Nostr, P2PK, HTLCs, on-chain, NFC, social, AI, maps, merchant
catalogue, advanced spending conditions. Each is a later layer, not a first-run
decision.

---

## 5. What we borrow, and from whom

| Pattern | Source | Decision for us |
|---|---|---|
| Two-button home | Phoenix, Wallet of Satoshi | Home has one primary Send, one secondary Claim/Add. |
| Big bottom CTA | Venmo | Primary action is a large, unmistakable button. |
| Human handle / pay by name | Cash App, Strike, Sovran | Start with links; add names when there is an identity layer. |
| Progressive onboarding | Revolut, Wise | Claim first; passkey and recovery after value. |
| Fee and status transparency | Wise | Review screen + receipt + activity states. |
| Unified activity | Monzo | One feed, not separate tabs. |
| "Top up" language | eNuts | Use "Add money", never "mint" or "invoice". |
| Trust copy | Nutstash, Macadamia | One sentence about the mint, in plain language. |
| QR + share sheet | Phoenix, Minibits | Every send produces a link and a QR; use the OS share sheet. |
| Test-money badge | Denominate source badges | A small, honest badge on every test-money surface. |
| Restrained design system | Denominate | Warm paper, ink, orange accent, Geist/Geist Mono/Source Serif 4. |

---

## 6. What this means for the build

1. **Ship three screens first:** Home, Send, Claim. Add Activity when there is
   something to list.
2. **One mint, one currency, fiat-first.** No mint picker until the pilot
   demands it.
3. **Claim-first stays the differentiator.** No competitor in this review makes
   "receive money without an account" the front door.
4. **The design system is Denominate's.** Same tokens, fonts, layers, and
   themes. The wallet is a different product, not a different visual language.
5. **Measure the baseline:** time to first claim, completion of send, support
   contacts per 100 users, and loss events per 1,000.

---

## 7. Open questions for user testing

- Does "Send" + "Claim" describe the job, or do people expect "Request"?
- Is fiat-first enough, or do some users want sats visible?
- Does the trust line ("held by [mint]") increase or reduce confidence?
- When should the passkey prompt appear: before claim, after claim, or on
  second visit?
- Does "cash out" need to exist before the pilot feels like money?
