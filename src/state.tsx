import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { getEncodedToken, getTokenMetadata } from '@cashu/coco-core';
import { useBalances, useManager, useMints } from '@cashu/coco-react';
import { getPrice, type PriceQuote } from './lib/price';
import {
  CURRENCY,
  DEFAULT_MINT,
  FALLBACK_SATS_PER_UNIT,
  TEST_TOPUP_FIAT,
} from './config';

const STARTED_KEY = 'biggo.started';

const sameMint = (a: string, b: string) =>
  a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

type Status = 'loading' | 'ready';

interface AppContextValue {
  started: boolean;
  status: Status;
  balance: number;
  rate: number;
  price: PriceQuote;
  busy: boolean;
  error: string | null;
  clearError: () => void;
  start: () => Promise<void>;
  /** Claim a token. Returns the net sats received (0 on failure). */
  claim: (token: string) => Promise<number>;
  send: (sats: number, memo?: string) => Promise<string | null>;
  addTestMoney: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const manager = useManager();
  const { balances, refresh: refreshBalances } = useBalances();
  const { addNewMint, trustMint, isTrustedMint } = useMints();

  const [started, setStarted] = useState(
    () => localStorage.getItem(STARTED_KEY) === '1',
  );
  const [status, setStatus] = useState<Status>('loading');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [price, setPrice] = useState<PriceQuote>({
    satsPerUnit: FALLBACK_SATS_PER_UNIT,
    asOf: 0,
    source: 'fallback',
    cached: false,
  });
  const rate = price.satsPerUnit;

  const fail = useCallback((err: unknown) => {
    setError(err instanceof Error ? err.message : 'Something went wrong.');
  }, []);

  const ensureMint = useCallback(async () => {
    if (await isTrustedMint(DEFAULT_MINT)) return;
    try {
      await addNewMint(DEFAULT_MINT, { trusted: true });
    } catch {
      // Already known but untrusted (or added by another path).
      await trustMint(DEFAULT_MINT);
    }
  }, [addNewMint, isTrustedMint, trustMint]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        await ensureMint();
      } catch (err) {
        if (alive) fail(err);
      } finally {
        if (alive) setStatus('ready');
      }
    })();
    return () => {
      alive = false;
    };
  }, [ensureMint, fail]);

  useEffect(() => {
    let alive = true;
    getPrice(CURRENCY)
      .then((quote) => {
        if (alive) setPrice(quote);
      })
      .catch(() => {
        /* the fallback rate is fine */
      });
    return () => {
      alive = false;
    };
  }, []);

  const guard = useCallback(
    async <T,>(fn: () => Promise<T>): Promise<T | undefined> => {
      setBusy(true);
      setError(null);
      try {
        return await fn();
      } catch (err) {
        fail(err);
        return undefined;
      } finally {
        setBusy(false);
      }
    },
    [fail],
  );

  const markStarted = useCallback(() => {
    localStorage.setItem(STARTED_KEY, '1');
    setStarted(true);
  }, []);

  const start = useCallback(async () => {
    await guard(async () => {
      await ensureMint();
      markStarted();
    });
  }, [guard, ensureMint, markStarted]);

  const claim = useCallback(
    async (token: string) => {
      let received = 0;
      await guard(async () => {
        const meta = getTokenMetadata(token);
        if (!sameMint(meta.mint, DEFAULT_MINT)) {
          throw new Error(
            'This link is from a different service. Biggo can only claim links made with Biggo right now.',
          );
        }
        await ensureMint();
        const prepared = await manager.ops.receive.prepare({ token });
        const finalized = await manager.ops.receive.execute(prepared.id);
        received = Math.max(
          0,
          finalized.amount.toNumber() - finalized.fee.toNumber(),
        );
        markStarted();
        await refreshBalances();
      });
      return received;
    },
    [guard, ensureMint, manager, markStarted, refreshBalances],
  );

  const send = useCallback(
    async (sats: number, memo?: string) => {
      let encoded: string | null = null;
      await guard(async () => {
        await ensureMint();
        const prepared = await manager.ops.send.prepare({
          mintUrl: DEFAULT_MINT,
          amount: sats,
        });
        const { token } = await manager.ops.send.execute(prepared.id, { memo });
        encoded = getEncodedToken(token);
        await refreshBalances();
      });
      return encoded;
    },
    [guard, ensureMint, manager, refreshBalances],
  );

  const addTestMoney = useCallback(async () => {
    await guard(async () => {
      await ensureMint();
      const sats = Math.max(1, Math.round(rate * TEST_TOPUP_FIAT));
      const quote = await manager.quotes.mint.create({
        mintUrl: DEFAULT_MINT,
        method: 'bolt11',
        amount: sats,
      });
      const operation = await manager.ops.mint.prepare({ quote, amount: sats });

      let done = false;
      for (let i = 0; i < 40; i++) {
        try {
          await manager.ops.mint.checkPayment(operation.id);
        } catch {
          /* the quote may not be paid yet */
        }
        try {
          const current = await manager.ops.mint.finalize(operation.id);
          if (current.state === 'finalized') {
            done = true;
            break;
          }
        } catch {
          /* keep waiting */
        }
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      if (!done) throw new Error('The test payment did not arrive.');
      await refreshBalances();
    });
  }, [guard, ensureMint, manager, rate, refreshBalances]);

  const balance = balances.total.total.toNumber();

  const value: AppContextValue = {
    started,
    status,
    balance,
    rate,
    price,
    busy,
    error,
    clearError: () => setError(null),
    start,
    claim,
    send,
    addTestMoney,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
