// The only file that talks to @cashu/cashu-ts.
//
// The rest of the app deals in money and links; this facade hides mints,
// proofs, quotes and keysets.

import {
  MintQuoteState,
  Wallet,
  getEncodedToken,
  getTokenMetadata,
} from '@cashu/cashu-ts';
import type { Proof } from '@cashu/cashu-ts';
import { DEFAULT_MINT, MINTS, UNIT } from '../config';
import { deriveEncryptionKey, fingerprint, randomSeed } from './seed';
import {
  LocalCounterSource,
  loadDeviceSeed,
  loadProofs,
  saveDeviceSeed,
  saveProofs,
} from './store';

export interface Session {
  id: string;
  seed: Uint8Array<ArrayBuffer>;
  wallet: Wallet;
  mint: string;
  proofs: Proof[];
}

export function balanceOf(proofs: Proof[]): number {
  return proofs.reduce((sum, p) => sum + p.amount.toNumber(), 0);
}

function makeWallet(seed: Uint8Array<ArrayBuffer>, id: string, mint = DEFAULT_MINT): Wallet {
  return new Wallet(mint, {
    unit: UNIT,
    bip39seed: seed,
    counterSource: new LocalCounterSource(`ml.counters.${id}`),
  });
}

/** Create the device account. Safe to call only once per browser. */
export async function createSession(): Promise<Session> {
  const seed = randomSeed();
  const id = await fingerprint(seed);
  const wallet = makeWallet(seed, id);
  await wallet.loadMint();

  saveDeviceSeed(seed);
  const key = await deriveEncryptionKey(seed);
  const proofs = (await loadProofs(id, key)) ?? [];
  await saveProofs(id, key, proofs);

  return { id, seed, wallet, mint: DEFAULT_MINT, proofs };
}

/** Reopen the existing device account after a refresh. */
export async function resumeSession(): Promise<Session | null> {
  const seed = loadDeviceSeed();
  if (!seed) return null;

  const id = await fingerprint(seed);
  const wallet = makeWallet(seed, id);
  await wallet.loadMint();

  const key = await deriveEncryptionKey(seed);
  const proofs = (await loadProofs(id, key)) ?? [];
  return { id, seed, wallet, mint: DEFAULT_MINT, proofs };
}

export async function persist(session: Session, proofs: Proof[]): Promise<void> {
  const key = await deriveEncryptionKey(session.seed);
  await saveProofs(session.id, key, proofs);
}

export async function claimToken(session: Session, token: string): Promise<Proof[]> {
  const meta = getTokenMetadata(token);
  if (!MINTS.includes(meta.mint)) {
    throw new Error('This link is from a mint we do not support.');
  }
  if (meta.mint !== session.mint) {
    throw new Error('This link is for a different network.');
  }
  return session.wallet.receive(token);
}

export async function buildSend(
  session: Session,
  sats: number,
  memo?: string,
): Promise<{ token: string; keep: Proof[] }> {
  const { keep, send } = await session.wallet.send(sats, session.proofs);
  const token = getEncodedToken({
    mint: session.mint,
    proofs: send,
    memo,
    unit: UNIT,
  });
  return { token, keep };
}

export function tokenAmount(token: string): number {
  return getTokenMetadata(token).amount.toNumber();
}

/** Test-only top-up: the test mint's fake wallet auto-pays the quote. */
export async function mintTest(session: Session, sats: number): Promise<Proof[]> {
  const quote = await session.wallet.createMintQuoteBolt11(sats, 'Test top-up');
  let q = quote;
  for (let i = 0; i < 240; i++) {
    q = await session.wallet.checkMintQuoteBolt11(q.quote);
    if (q.state !== MintQuoteState.UNPAID) break;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  if (q.state === MintQuoteState.UNPAID) {
    throw new Error('The test mint did not confirm the payment.');
  }
  return session.wallet.mintProofsBolt11(sats, q);
}
