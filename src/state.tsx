import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Proof } from '@cashu/cashu-ts';
import * as wallet from './lib/wallet';
import { getSatsPerUnit } from './lib/price';
import { CURRENCY, FALLBACK_SATS_PER_UNIT, TEST_TOPUP_FIAT } from './config';

type Status = 'loading' | 'ready';

interface AppContextValue {
  session: wallet.Session | null;
  status: Status;
  balance: number;
  rate: number;
  busy: boolean;
  error: string | null;
  clearError: () => void;
  start: () => Promise<void>;
  /** Create a device account on demand, then claim. Returns sats received. */
  claim: (token: string) => Promise<number>;
  send: (sats: number, memo?: string) => Promise<string | null>;
  addTestMoney: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<wallet.Session | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rate, setRate] = useState(FALLBACK_SATS_PER_UNIT);
  const sessionRef = useRef<wallet.Session | null>(null);
  sessionRef.current = session;

  const fail = useCallback((err: unknown) => {
    setError(err instanceof Error ? err.message : 'Something went wrong.');
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const existing = await wallet.resumeSession();
        if (!alive) return;
        sessionRef.current = existing;
        setSession(existing);
      } catch (err) {
        if (alive) fail(err);
      } finally {
        if (alive) setStatus('ready');
      }
      try {
        const live = await getSatsPerUnit(CURRENCY);
        if (alive && live) setRate(live);
      } catch {
        /* the fallback rate is fine */
      }
    })();
    return () => {
      alive = false;
    };
  }, [fail]);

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

  const start = useCallback(async () => {
    await guard(async () => {
      const created = await wallet.createSession();
      sessionRef.current = created;
      setSession(created);
    });
  }, [guard]);

  const claim = useCallback(
    async (token: string) => {
      let amount = 0;
      await guard(async () => {
        let current = sessionRef.current;
        if (!current) {
          current = await wallet.createSession();
          sessionRef.current = current;
          setSession(current);
        }
        const received: Proof[] = await wallet.claimToken(current, token);
        amount = wallet.balanceOf(received);
        const next = [...current.proofs, ...received];
        const updated = { ...current, proofs: next };
        sessionRef.current = updated;
        setSession(updated);
        await wallet.persist(current, next);
      });
      return amount;
    },
    [guard],
  );

  const send = useCallback(
    async (sats: number, memo?: string) => {
      let token: string | null = null;
      await guard(async () => {
        const current = sessionRef.current;
        if (!current) throw new Error('Start first.');
        const result = await wallet.buildSend(current, sats, memo);
        token = result.token;
        const updated = { ...current, proofs: result.keep };
        sessionRef.current = updated;
        setSession(updated);
        await wallet.persist(current, result.keep);
      });
      return token;
    },
    [guard],
  );

  const addTestMoney = useCallback(async () => {
    await guard(async () => {
      let current = sessionRef.current;
      if (!current) {
        current = await wallet.createSession();
        sessionRef.current = current;
        setSession(current);
      }
      const sats = Math.max(1, Math.round(rate * TEST_TOPUP_FIAT));
      const minted = await wallet.mintTest(current, sats);
      const next = [...current.proofs, ...minted];
      const updated = { ...current, proofs: next };
      sessionRef.current = updated;
      setSession(updated);
      await wallet.persist(current, next);
    });
  }, [guard, rate]);

  const value: AppContextValue = {
    session,
    status,
    balance: session ? wallet.balanceOf(session.proofs) : 0,
    rate,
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
