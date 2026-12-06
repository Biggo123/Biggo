// Fiat price adapter.
//
// Cashu has no standard fiat price feed. The de facto pattern in Cashu wallets
// is Coinbase's exchange-rates endpoint, with Mempool.space as a Bitcoin-native
// fallback (see PRICE-FEED.md). cashu-ts and Coco are protocol/wallet engines
// and deliberately do not ship an FX feed.
//
// This module is display-only. A real fiat on-ramp must supply the settlement
// quote; the number here is an estimate, not a tradable rate.

import { FALLBACK_SATS_PER_UNIT } from '../config';

export interface PriceQuote {
  /** Sats per one unit of fiat (e.g. ~1,100 sats per EUR). */
  satsPerUnit: number;
  /** When the quote was produced, in epoch milliseconds. */
  asOf: number;
  /** Which provider produced the quote. */
  source: 'coinbase' | 'mempool' | 'fallback';
  /** True when this value came from the local cache rather than a live call. */
  cached: boolean;
}

const CACHE_PREFIX = 'step1.price';
const CACHE_MS = 5 * 60_000;
const FETCH_TIMEOUT_MS = 4_000;

function isPositive(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function readCache(currency: string): PriceQuote | null {
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}.${currency}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PriceQuote>;
    if (!isPositive(parsed.satsPerUnit) || typeof parsed.asOf !== 'number') {
      return null;
    }
    return {
      satsPerUnit: parsed.satsPerUnit,
      asOf: parsed.asOf,
      source: parsed.source === 'mempool' ? 'mempool' : 'coinbase',
      cached: true,
    };
  } catch {
    return null;
  }
}

function writeCache(currency: string, quote: PriceQuote): void {
  try {
    localStorage.setItem(`${CACHE_PREFIX}.${currency}`, JSON.stringify(quote));
  } catch {
    /* private mode may refuse storage; the in-memory quote still works */
  }
}

async function fetchJson(url: string): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`Price request failed: ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

/** Coinbase: 1 BTC = N fiat, returned as strings in a single rates object. */
async function fromCoinbase(currency: string): Promise<PriceQuote | null> {
  const json = await fetchJson('https://api.coinbase.com/v2/exchange-rates?currency=BTC');
  const rates = (json as { data?: { rates?: Record<string, string> } })?.data?.rates;
  const fiatPerBtc = Number(rates?.[currency.toUpperCase()]);
  if (!isPositive(fiatPerBtc)) return null;
  return {
    satsPerUnit: 1e8 / fiatPerBtc,
    asOf: Date.now(),
    source: 'coinbase',
    cached: false,
  };
}

/** Mempool: 1 BTC = N fiat, plus a server `time` in seconds. */
async function fromMempool(currency: string): Promise<PriceQuote | null> {
  const json = (await fetchJson('https://mempool.space/api/v1/prices')) as Record<string, unknown>;
  const fiatPerBtc = json?.[currency.toUpperCase()];
  if (!isPositive(fiatPerBtc)) return null;
  const time = json?.time;
  return {
    satsPerUnit: 1e8 / fiatPerBtc,
    asOf: isPositive(time) ? time * 1000 : Date.now(),
    source: 'mempool',
    cached: false,
  };
}

/**
 * Fetch a price quote for `currency`.
 *
 * Order: fresh cache -> Coinbase -> Mempool -> stale cache -> configured
 * fallback. Every network failure is silent by design; a missing price must
 * never block the wallet.
 */
export async function getPrice(currency: string): Promise<PriceQuote> {
  const cached = readCache(currency);
  if (cached && Date.now() - cached.asOf < CACHE_MS) return cached;

  for (const provider of [fromCoinbase, fromMempool]) {
    try {
      const quote = await provider(currency);
      if (quote) {
        writeCache(currency, quote);
        return quote;
      }
    } catch {
      /* try the next provider */
    }
  }

  if (cached) return cached;
  return {
    satsPerUnit: FALLBACK_SATS_PER_UNIT,
    asOf: Date.now(),
    source: 'fallback',
    cached: false,
  };
}
