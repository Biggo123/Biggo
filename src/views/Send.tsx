import { useState, type FormEvent } from 'react';
import { useApp } from '../state';
import { fiatToSats, fmtFiat, satsToFiat } from '../format';
import { Button, Card, Field } from '../components/ui';

export default function Send() {
  const { balance, rate, send, busy } = useApp();
  const [amount, setAmount] = useState('10');
  const [phase, setPhase] = useState<'form' | 'done'>('form');
  const [link, setLink] = useState('');
  const [sent, setSent] = useState(0);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fiat = parseFloat(amount) || 0;
  const sats = fiatToSats(fiat, rate);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (fiat <= 0) return;
    if (sats > balance) {
      setError('You do not have that much yet.');
      return;
    }
    const token = await send(sats);
    if (!token) {
      setError('Could not create the link.');
      return;
    }
    setLink(
      `${window.location.origin}${window.location.pathname}#/claim/${encodeURIComponent(token)}`,
    );
    setSent(sats);
    setPhase('done');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Biggo',
          text: `Here's ${fmtFiat(satsToFiat(sent, rate))}.`,
          url: link,
        });
      } else {
        await copy();
      }
    } catch {
      /* dismissed */
    }
  }

  if (phase === 'done') {
    return (
      <div className="stack">
        <Card className="center success">
          <div className="check">✓</div>
          <h2>
            <span className="amount">{fmtFiat(satsToFiat(sent, rate))}</span> is ready
          </h2>
          <p className="muted">Send this link to one person. They claim it in a tap.</p>
          <Button block onClick={copy}>
            {copied ? 'Copied' : 'Copy link'}
          </Button>
          <Button variant="secondary" block onClick={share}>
            Share…
          </Button>
          <Button variant="ghost" block onClick={() => (window.location.hash = '#/')}>
            Done
          </Button>
          <p className="fineprint muted">
            Anyone with this link can claim the money. Only share it with the person
            you're paying.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="stack">
      <p className="eyebrow">Send</p>
      <h1>Send money</h1>
      <Card>
        <form className="stack" onSubmit={submit}>
          <Field
            label={`Amount · ${fmtFiat(satsToFiat(balance, rate))} available`}
            type="number"
            min="0.5"
            step="0.5"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            autoFocus
          />
          <div className="quick">
            {[5, 10, 20, 50].map((value) => (
              <button
                key={value}
                type="button"
                className="chip"
                onClick={() => setAmount(String(value))}
              >
                {fmtFiat(value)}
              </button>
            ))}
          </div>
          <Button type="submit" block busy={busy} disabled={fiat <= 0}>
            Create link
          </Button>
          <p className="fineprint muted">
            You'll get a link. Send it to one person — they don't need an app.
          </p>
        </form>
      </Card>
      {error ? <p className="error center">{error}</p> : null}
      <a className="link center" href="#/">
        ← Back
      </a>
    </div>
  );
}
