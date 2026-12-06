// Fiat-first formatting. The user should be able to use the whole app without
// ever reading the word "satoshi" or "bitcoin".

import { CURRENCY, LOCALE } from './config';

export function fmtFiat(amount: number): string {
  return new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function fmtSats(n: number): string {
  return `${Math.round(n).toLocaleString('en-US')} sats`;
}

/** sats per unit of fiat (e.g. ~1,100 sats per EUR) -> fiat amount */
export function satsToFiat(sats: number, satsPerUnit: number): number {
  if (!satsPerUnit || satsPerUnit <= 0) return 0;
  return sats / satsPerUnit;
}

/** fiat amount -> whole sats */
export function fiatToSats(amount: number, satsPerUnit: number): number {
  if (!satsPerUnit || satsPerUnit <= 0) return 0;
  return Math.max(1, Math.round(amount * satsPerUnit));
}
