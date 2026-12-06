// A device account is just a random 64-byte seed. No username, no password, no
// seed phrase. It is created the moment someone claims their first link, which
// is what lets a recipient get the money before being asked to sign up.

export function randomSeed(): Uint8Array<ArrayBuffer> {
  return crypto.getRandomValues(new Uint8Array(64));
}

/** Stable, non-reversible namespace for this device account's storage. */
export async function fingerprint(seed: Uint8Array<ArrayBuffer>): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', seed);
  return hex(new Uint8Array(digest));
}

/** 256-bit AES-GCM key for the local proof cache. Domain-separated from the seed. */
export async function deriveEncryptionKey(seed: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey('raw', seed, 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    {
      name: 'HKDF',
      hash: 'SHA-256',
      salt: new Uint8Array(0),
      info: new TextEncoder().encode('money/storage'),
    },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export function hex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function fromHex(value: string): Uint8Array<ArrayBuffer> {
  const clean = value.replace(/[^0-9a-fA-F]/g, '');
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}
