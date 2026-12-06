// Everything network/currency-specific lives here.
//
// Biggo is the product name. The point of this build is the flow, not the
// brand.

export const APP_NAME = 'Biggo';

// Fiat is the only unit the user should ever see in the main flow.
export const CURRENCY = 'EUR';
export const LOCALE = 'en-IE';

// Biggo uses one mint. It is infrastructure, not a user choice: no picker in
// the main flow. The free test mint auto-pays invoices, so "add money" works
// instantly with fake sats. Swap for a real mint when there is a real on-ramp.
export const MINTS = ['https://testnut.cashu.space'];
export const DEFAULT_MINT = MINTS[0]!;
export const UNIT = 'sat' as const;

// Used until the live BTC price arrives (roughly 1 EUR in sats).
export const FALLBACK_SATS_PER_UNIT = 1000;

// How much test money "Add money" creates per tap.
export const TEST_TOPUP_FIAT = 10;

// IndexedDB database name for the Coco wallet.
export const COCO_DB_NAME = 'biggo-wallet';
