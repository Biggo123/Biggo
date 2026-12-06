import { useMemo, useState } from 'react';
import { getTokenMetadata } from '@cashu/coco-core';
import { useApp } from '../state';
import { fmtFiat, fmtSats, satsToFiat } from '../format';
import { Button, Card } from '../components/ui';

export default function Claim({ token }: { token: string }) {
  const { claim, rate, busy, error } = useApp();
  const [done, setDone] = useState<number | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const preview = useMemo(() => {
    try {
      return getTokenMetadata(token).amount.toNumber();
    } catch {
      return null;
    }
  }, [token]);

  async function doClaim() {
    setLocalError(null);
    const amount = await claim(token);
    if (amount > 0) setDone(amount);
    else setLocalError('This link could not be claimed. It may already be spent.');
  }

  if (preview === null) {
    return (
      <Card className="center">
        <p className="error">That link doesn't look like money.</p>
        <Button variant="secondary" block onClick={() => (window.location.hash = '#/')}>
          Go home
        </Button>
      </Card>
    );
  }

  if (done !== null) {
    return (
      <div className="stack">
        <Card className="center success">
          <div className="check">✓</div>
          <p className="eyebrow">Received</p>
          <h1 className="amount">{fmtFiat(satsToFiat(done, rate))}</h1>
          <p className="muted">It's yours. No account needed.</p>
          <Button block onClick={() => (window.location.hash = '#/send')}>
            Send some on
          </Button>
          <Button variant="secondary" block onClick={() => (window.location.hash = '#/')}>
            Keep it
          </Button>
        </Card>
        <p className="fineprint muted center">{fmtSats(done)}</p>
      </div>
    );
  }

  return (
    <div className="stack">
      <Card className="center">
        <div className="mark">B</div>
        <p className="eyebrow">You've got</p>
        <h1 className="amount">{fmtFiat(satsToFiat(preview, rate))}</h1>
        <p className="muted">from a friend.</p>
        <Button block busy={busy} onClick={doClaim}>
          Claim it
        </Button>
        <p className="fineprint muted">No app, no account. It's yours in one tap.</p>
      </Card>
      {error || localError ? <p className="error center">{error || localError}</p> : null}
    </div>
  );
}
