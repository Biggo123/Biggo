// Live BTC price in the display currency, expressed as sats per unit of fiat.
// Failure is silent: the UI falls back to config.FALLBACK_SATS_PER_UNIT.

const CACHE_MS = 5 * 60_000;

let cached: { rate: number; at: number } | null = null;

export async function getSatsPerUnit(currency: string): Promise<number | null> {
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.rate;
  try {
    const code = currency.toLowerCase();
    const res = await fetch(
      `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=${code}`,
    );
    const json = (await res.json()) as Record<string, Record<string, number> | undefined>;
    const price = json?.bitcoin?.[code];
    if (typeof price === 'number' && price > 0) {
      const rate = 1e8 / price;
      cached = { rate, at: Date.now() };
      return rate;
    }
  } catch {
    /* ignore */
  }
  return cached?.rate ?? null;
}
