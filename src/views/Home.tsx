import { useState } from 'react';
import { useApp } from '../state';
import { fmtFiat, fmtSats, satsToFiat } from '../format';
import { Card } from '../components/ui';

export default function Home() {
  const { balance, rate, price, addTestMoney, busy } = useApp();
  const [adding, setAdding] = useState(false);

  async function add() {
    setAdding(true);
    await addTestMoney();
    setAdding(false);
  }

  return (
    <div className="stack">
      <Card className="balance">
        <p className="balance__label">Your money</p>
        <p className="balance__amount">{fmtFiat(satsToFiat(balance, rate))}</p>
        <p
          className="balance__sats"
          title={
            price.asOf
              ? `Rate from ${price.source}${price.cached ? ' (cached)' : ''}, ${new Date(
                  price.asOf,
                ).toLocaleTimeString()}`
              : 'Using the fallback rate'
          }
        >
          {fmtSats(balance)}
        </p>
      </Card>

      <div className="actions">
        <a className="action" href="#/send">
          <span className="action__icon">→</span>
          <span className="action__title">Send</span>
          <span className="action__sub">Give money to someone</span>
        </a>
        <button className="action" onClick={add} disabled={adding || busy} type="button">
          <span className="action__icon">＋</span>
          <span className="action__title">{adding ? 'Adding…' : 'Add money'}</span>
          <span className="action__sub">Test money for now</span>
        </button>
      </div>

      <p className="muted fineprint center">
        <span className="badge">Test money</span> It has no value and cannot be cashed out yet.
      </p>
    </div>
  );
}
