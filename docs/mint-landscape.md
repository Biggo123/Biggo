# Mint landscape

Snapshot: **6 December 2026**. Sources: the public MintRadar API
(`/api/mints/known`), cashu.live, cashumints.space, the Cashu FAQ, and Minibits'
terms.

## The measurement problem

There is no official "largest mint" ranking, because **no mint publishes audited
assets under management**. The available signals measure different things:

- **Community reviews** — signed NIP-87 events on Nostr. Useful, but Sybil-prone
  and opinion-based.
- **Reliability score** — uptime, audit results, NUT support, software freshness
  and contact info. A health signal, **not solvency**.
- **Visible Lightning capacity** — the mint node's channels and capacity.
  A proxy for size, **not proof of reserves**.
- **Activity** — mint/melt counts. Busy, but not the same as value held.

MintRadar says it plainly: *"Reliability is a health signal, not solvency."*
Use these as filters, not as a guarantee.

## Most reviewed (community signal)

| Mint | URL | Score | Reviews | Avg | Software | Units | Server |
|---|---|---|---|---|---|---|---|
| Minibits mint | `mint.minibits.cash/Bitcoin` | 97 | **95** | 4.7 | cdk-mintd 0.18.3 | sat | DE |
| 21Mint | `21mint.me` | 97 | 26 | 4.6 | Nutshell 0.21.0 | sat | US |
| cashu.chat | `mint.cashu.chat` | 74 | 22 | 4.8 | Nutshell 0.20.2 | sat | HK |
| WesternBTC | `mint.westernbtc.com` | 82 | 19 | 4.7 | cdk-mintd 0.17.6 | sat | US |
| macadamia Mint | `mint.macadamia.cash` | 97 | 17 | 4.9 | cdk-mintd 0.18.1 | sat | DE |
| Mint Cuba Bitcoin | `mint.cubabitcoin.org` | 98 | 16 | 4.9 | Nutshell 0.22.1 | sat | US |
| antifiat | `antifiat.cash` | 95 | 15 | 4.5 | Nutshell 0.22.1 | sat | DE |
| Voltz Mint | `mint.lnvoltz.com` | 72 | 13 | 4.6 | Nutshell 0.20.3 | sat | US |
| Cashu mint | `mint.gitvid.net` | 67 | 8 | 4.4 | Nutshell 0.20.1 | sat | US |
| Kashu.me | `kashu.me` | 95 | 7 | 5.0 | Nutshell 0.22.1 | sat | US |
| 21linz | `mint.21linz.at` | 63 | 7 | 4.9 | cdk-mintd 0.18.3 | sat | AT |
| Mountainlake M5 | `mint.mountainlake.io` | 77 | 7 | 5.0 | Nutshell 0.22.1 | sat | CH |
| cashu.cz | `cashu.cz` | 84 | 5 | 5.0 | Nutshell 0.22.1 | sat | DE |
| Forge | `forge.flashapp.me` | **99** | 5 | 4.4 | Nutshell 0.22.1 | sat/usd | DE |

**Reading it:** Minibits is the clear community leader — 95 reviews, more than
three times the next mint. The long tail is steep; most mints have fewer than
ten reviews.

## Highest reliability (at least 2 reviews)

| Mint | Score | Reviews | Uptime 24h | Software | Units | Server |
|---|---|---|---|---|---|---|
| Forge | 99 | 5 | 100% | Nutshell 0.22.1 | sat/usd | DE |
| Mint Cuba Bitcoin | 98 | 16 | 100% | Nutshell 0.22.1 | sat | US |
| 21Mint | 97 | 26 | 100% | Nutshell 0.21.0 | sat | US |
| Kinda Reckless | 97 | 2 | 100% | Nutshell 0.21.0 | sat | US |
| LNpay Mint | 97 | 4 | 100% | Nutshell 0.22.0 | sat | DE |
| macadamia Mint | 97 | 17 | 100% | cdk-mintd 0.18.1 | sat | DE |
| Minibits mint | 97 | 95 | 100% | cdk-mintd 0.18.3 | sat | DE |
| antifiat | 95 | 15 | 100% | Nutshell 0.22.1 | sat | DE |
| Kashu.me | 95 | 7 | 100% | Nutshell 0.22.1 | sat | US |
| LemonFizz | 85 | 5 | 100% | cdk-mintd 0.17.3 | sat | MY |
| cashu.cz | 84 | 5 | 100% | Nutshell 0.22.1 | sat | DE |
| Mountainlake M7 | 84 | 3 | 100% | cdk-mintd 0.18.2 | sat | CH |
| WesternBTC | 82 | 19 | 100% | cdk-mintd 0.17.6 | sat | US |
| Voltz | 72 | 13 | 100% | Nutshell 0.20.3 | sat | US |

Uptime is high among the mints that are online, but the network still churns:
roughly 63 mints tracked, 45 online non-test at the snapshot, and 15 offline for
more than 24 hours. A high 24-hour uptime is not a long-term guarantee.

## Largest visible Lightning capacity

From cashu.live. This is the mint node's channel capacity, **not reserves**.

| Mint | Channels | Capacity | Mints / melts | Notes |
|---|---|---|---|---|
| Mountainlake M7 `m7.mountainlake.io` | 110 | **10.0 BTC** | 279 / 352 | By far the largest visible node; 84 score, 3 reviews. |
| 28MINT `mint.28waves.com` | 8 | 3.40 BTC | 615 / 586 | 4.7 rating, 3 reviews. |
| Forge `forge.flashapp.me` | 6 | 3.34 BTC | 515 / 671 | 99 score, sat/usd; monitors disagree on uptime. |
| Coinos `mint.coinos.io` | 24 | 2.18 BTC | 12 / 32 | Established Lightning wallet operator; 32 reviews. |
| ColBitcoin `mint.colbitcoin.com` | 10 | 0.81 BTC | 14 / 8 | 0.81 BTC visible capacity. |
| cashu.21m.lol | 3 | 0.37 BTC | 1,535 / 1,585 | Very busy, small visible capacity. |
| Mint Cuba Bitcoin | 9 | 0.34 BTC | 854 / 864 | 98 score, 16 reviews, community mint. |
| 21Mint / Kashu.me | 16 | 0.30 BTC | ~1,700 / ~1,800 | Same visible node; high activity. |
| cashu.cz | 7 | 0.24 BTC | 726 / 906 | 84 score, 5 reviews. |
| Chorus OFF `mint.chorus.community` | 4 | 0.18 BTC | 395 / 375 | sat/usd/eur, 90 score. |

**Reading it:** Mountainlake M7 dominates visible capacity, but it has very few
reviews. Minibits and Macadamia have far less visible capacity but much more
community signal. A big node is not automatically a safe mint.

## Multi-unit mints

Most mints are **SAT only**. Multi-unit is still rare:

| Mint | Units | Score | Reviews |
|---|---|---|---|
| Forge `forge.flashapp.me` | sat, usd | 99 | 5 |
| Chorus OFF `mint.chorus.community` | sat, usd, eur | 90 | 1 |
| Rugs Monthly `rugs.cashu.exchange` | sat, usd | 85 | 0 |
| Mint A `mint-f8xsif6.cdv.be-bop.dev` | chf, chf-employee, chf-musician | 75 | 1 (test) |

If Biggo ever needs a EUR unit, Chorus is one of the few live options — but it
has almost no review history.

## The three in your wallet

| Wallet label | Mint | Snapshot |
|---|---|---|
| **Minibits** | `mint.minibits.cash/Bitcoin` | cdk-mintd 0.18.3, sat, DE, score 97, 95 reviews. The most-reviewed mint. Minibits' terms call it experimental, non-commercial, best-effort, with **no uptime guarantee** and reserves in the operator's Lightning node. |
| **Chorus OFF** | `mint.chorus.community` | Nutshell 0.20.3.1, sat/usd/eur, DE, score 90, 1 review. MintRadar lists it as **"Chorus OFF Mint"** and online; "OFF" may be part of the directory name or a wallet-side status, not proof the mint is down. |
| **macadamia** | `mint.macadamia.cash` | cdk-mintd 0.18.1, sat, DE, score 97, 17 reviews, very low latency. Wallet-run by Macadamia. |

All three are **German-hosted** at the snapshot, which is plausible for a
European wallet's default list. They are not necessarily "the three largest";
they are the three most visible to that wallet.

## What the data says

1. **Minibits is the community default.** 95 reviews and a 97 score. It is also
   explicitly experimental and non-commercial. Popularity is not a guarantee.
2. **Two implementations dominate:** Nutshell (Python reference) and cdk-mintd
   (Rust). Both are open source and well represented.
3. **SAT is the default unit.** Multi-unit mints are rare and lightly reviewed.
4. **Most mints are small and community-run.** A handful have large visible
   Lightning capacity; that is not the same as large reserves.
5. **Reviews are concentrated.** The top handful carry most of the signal; the
   long tail is thin. Sybil reviews are possible.
6. **The network is healthy but churny.** High uptime among online mints, but a
   meaningful number go offline for days.

## How Biggo should choose

Do not choose by "largest." Choose by **fit and transparency**:

- **Required NUTs:** 04, 05, 07, 09, 12, 17, 19, 20. Nice to have: 11 (P2PK),
  14 (HTLC), 29 (batch mint), 30 (onchain).
- **Uptime and software freshness.** Prefer a current Nutshell or cdk-mintd.
- **Contactability.** A real operator with a contact method and terms.
- **Reserve transparency.** A watchdog or reserve attestation is a strong plus.
- **Fees and limits.** Understand mint/melt fees and min/max amounts.
- **Units.** SAT for the pilot; EUR only if a multi-unit mint is required.
- **Jurisdiction and terms.** Know who the operator is and what they disclaim.

### Shortlist to evaluate for a real-money pilot

| Candidate | Why | Caveat |
|---|---|---|
| **Minibits** | Most reviewed, 97 score, watchdog, open source | Explicitly experimental, no uptime guarantee, SAT only |
| **Macadamia** | 97 score, 4.9 rating, low latency | Wallet-run, 17 reviews, SAT only |
| **Forge** | 99 score, sat/usd, large visible capacity | Only 5 reviews; monitors disagree on uptime |
| **Coinos** | Established operator, 2.18 BTC visible capacity | 32 reviews, lower score |
| **Mint Cuba Bitcoin** | 98 score, 4.9 rating, community | Regional/community focus |
| **Chorus** | sat/usd/eur | 1 review; low history |
| **21Mint** | 97 score, high activity | US-hosted, 26 reviews |

**Pilot recommendation:** stay on a test mint until the UX is validated. For the
first real-money pilot, evaluate **Minibits** (community trust) and **Macadamia**
(reliability) with small caps, and keep **Forge** as a multi-unit backup. Test
each with an amount you can afford to lose before committing.

## Sources

- [MintRadar](https://mintradar.org/) and its public API
- [cashu.live](https://cashu.live/)
- [Cashumints.space](https://cashumints.space/)
- [Cashu FAQ](https://docs.cashu.space/faq)
- [Minibits terms](https://minibits.cash/terms)
- [Awesome Cashu](https://github.com/cashubtc/awesome-cashu)

> Mints are custodial. A mint can disappear with your money. This page is a
> snapshot of public signals, not an endorsement or a solvency audit.
