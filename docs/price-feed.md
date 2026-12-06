# Price feed research

Question: where do Cashu wallets get their fiat price, and is there a standard?

Short answer: **there is no Cashu NUT or SDK standard for fiat prices.** The
wallets converge on a small set of public APIs. The most common is
**Coinbase's exchange-rates endpoint**, with **Mempool.space** as the
Bitcoin-native fallback. The SDKs (cashu-ts, Coco) are protocol/wallet engines
and deliberately do not ship an FX feed.

## What the wallets actually use

| Wallet | Source | Refresh / cache | Notes |
|---|---|---|---|
| **cashu.me** (PWA) | `https://api.coinbase.com/v2/exchange-rates?currency=BTC` | 60 s minimum between fetches; persisted in `localStorage` | Fetches every fiat rate in one response, then selects the user's currency. |
| **Cashu Me** (native, `cashubtc/wallet`) | Coinbase (`fetchCoinbasePrice`) | 60 s auto-refresh; cached per currency with a timestamp | Same endpoint on iOS and Android; cached price survives offline. |
| **Sovran** | Coinbase primary, then `https://mempool.space/api/v1/prices` | 10 min poll; 2 h stale budget; persisted with `serverUpdatedAt` | Validates the schema, enforces a request timeout, and rejects Mempool snapshots whose `time` is outside an accepted window. The most defensive implementation in the group. |
| **eNuts** | `https://blockchain.info/ticker` | Service-level fetch; validates `last/buy/sell/symbol` | One object per currency; simple and battle-tested, but a heavier payload. |
| **Minibits** | Its own server: `MINIBITS_SERVER_API_HOST + '/rate/<currency>'` | Project-operated | Returns `{ currency, rate }`, where `rate` is in sats. Not a public standard. |

`cashu-ts` and Coco expose amounts and units (`sat`, `msat`, `usd`, `eur`, …) but
no fiat exchange rate. The mint does not provide one either. Price is an
application concern in every wallet.

## The de facto pattern

1. **One request returns all fiat rates.** Coinbase returns a `rates` object for
   every currency; Mempool returns a small fixed set. No per-currency requests.
2. **Cache the last good quote with a timestamp.** `localStorage` on web,
   AsyncStorage/secure storage on native.
3. **Refresh on an interval**, typically 60 s (cashu.me, Cashu Me) or 10 min
   with a longer stale budget (Sovran).
4. **Keep the last value when the network fails.** Show it as stale rather than
   blanking the balance.
5. **Try a second provider.** Sovran does Coinbase → Mempool; eNuts and
   Minibits use a single provider.
6. **Treat the number as display-only.** None of these wallets use the display
   feed as the settlement quote for a real fiat on-ramp.

## Our adapter

`src/lib/price.ts` follows the common pattern, kept small and app-local:

- **Primary:** Coinbase `GET /v2/exchange-rates?currency=BTC`.
- **Fallback:** Mempool `GET /api/v1/prices`.
- **Last resort:** the existing cached quote, then `FALLBACK_SATS_PER_UNIT`.
- 4 s timeout per provider, 5 min in-memory + `localStorage` cache.
- Returns `{ satsPerUnit, asOf, source }` so the UI can show freshness.
- Conversion is `satsPerUnit = 1e8 / fiatPerBtc`, matching every wallet above.

This is deliberately **not** in Coco or cashu-ts. If we later need a shared,
CORS-safe feed, it gets its own thin endpoint, not another project's worker.

## Sources

- cashu.me: `src/stores/price.ts`
- Cashu Me native: `android/.../Core/PriceService.kt`, `ios/.../Core/PriceService.swift`
- Sovran: `app/shared/lib/apiClient.ts` (`fetchBtcRates`), `app/shared/lib/pricelistFeed.ts`
- eNuts: `src/services/ExchangeRateService.ts`
- Minibits: `src/services/minibitsService.ts` (`getExchangeRate`)
