import type { CocoConfig } from '@cashu/coco-core';
import { IndexedDbRepositories } from '@cashu/coco-indexeddb';
import { localStorageSeedGetter } from '@cashu/coco-react';
import { COCO_DB_NAME } from '../config';

// One IndexedDB database per browser. Coco owns proofs, counters, keysets,
// quote lifecycle, operation recovery and proof-state watching.
const repo = new IndexedDbRepositories({ name: COCO_DB_NAME });

// Demo-grade seed storage. The passkey work will replace this with a
// PRF-derived seed (or a passkey-gated encrypted seed), wired through this
// same `seedGetter`.
const seedGetter = localStorageSeedGetter({ storageKey: 'biggo.seed' });

export const cocoConfig: CocoConfig = {
  repo,
  seedGetter,
};
