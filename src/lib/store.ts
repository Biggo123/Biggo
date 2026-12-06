// Local persistence for the pilot.
//
//  * localStorage  — the device seed, encrypted proofs, and NUT-13 counters.
//
// The seed is stored in the clear on this device: it is a hot wallet holding
// test money. A production build would wrap it with a passkey or platform
// keystore before holding anything real.

import { deserializeProofs, serializeProofs } from '@cashu/cashu-ts';
import type { CounterRange, CounterSource, Proof } from '@cashu/cashu-ts';
import { fromHex, hex } from './seed';

const DEVICE_SEED_KEY = 'ml.deviceSeed';

export function saveDeviceSeed(seed: Uint8Array<ArrayBuffer>): void {
  localStorage.setItem(DEVICE_SEED_KEY, hex(seed));
}

export function loadDeviceSeed(): Uint8Array<ArrayBuffer> | null {
  const value = localStorage.getItem(DEVICE_SEED_KEY);
  if (!value) return null;
  try {
    return fromHex(value);
  } catch {
    return null;
  }
}

export function clearDeviceSeed(): void {
  localStorage.removeItem(DEVICE_SEED_KEY);
}

// ---- encrypted proofs --------------------------------------------------------

function proofsKey(namespace: string): string {
  return `ml.proofs.${namespace}`;
}

async function encryptText(plain: string, key: CryptoKey): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(plain),
  );
  return JSON.stringify({ iv: hex(iv), ct: hex(new Uint8Array(ciphertext)) });
}

async function decryptText(payload: string, key: CryptoKey): Promise<string> {
  const { iv, ct } = JSON.parse(payload) as { iv: string; ct: string };
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: fromHex(iv) },
    key,
    fromHex(ct),
  );
  return new TextDecoder().decode(plaintext);
}

export async function saveProofs(
  namespace: string,
  key: CryptoKey,
  proofs: Proof[],
): Promise<void> {
  const json = JSON.stringify(serializeProofs(proofs));
  localStorage.setItem(proofsKey(namespace), await encryptText(json, key));
}

export async function loadProofs(
  namespace: string,
  key: CryptoKey,
): Promise<Proof[] | null> {
  const payload = localStorage.getItem(proofsKey(namespace));
  if (!payload) return null;
  try {
    return deserializeProofs(await decryptText(payload, key));
  } catch {
    return null;
  }
}

// ---- deterministic counters (NUT-13) ----------------------------------------

export class LocalCounterSource implements CounterSource {
  constructor(private storageKey: string) {}

  private read(): Record<string, number> {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) ?? '{}') as Record<string, number>;
    } catch {
      return {};
    }
  }

  private write(map: Record<string, number>): void {
    localStorage.setItem(this.storageKey, JSON.stringify(map));
  }

  async reserve(keysetId: string, n: number): Promise<CounterRange> {
    const map = this.read();
    const start = map[keysetId] ?? 0;
    map[keysetId] = start + n;
    this.write(map);
    return { start, count: n };
  }

  async reserveAt(keysetId: string, start: number, count: number): Promise<CounterRange> {
    const map = this.read();
    const next = map[keysetId] ?? 0;
    if (start < next) throw new Error('counter range already issued');
    map[keysetId] = start + count;
    this.write(map);
    return { start, count };
  }

  async advanceToAtLeast(keysetId: string, minNext: number): Promise<void> {
    const map = this.read();
    map[keysetId] = Math.max(map[keysetId] ?? 0, minNext);
    this.write(map);
  }

  async snapshot(): Promise<Record<string, number>> {
    return this.read();
  }

  async setNext(keysetId: string, next: number): Promise<void> {
    const map = this.read();
    map[keysetId] = next;
    this.write(map);
  }
}
