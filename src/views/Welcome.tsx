import { useApp } from '../state';
import { Button, Card } from '../components/ui';

export default function Welcome() {
  const { start, busy } = useApp();

  return (
    <div className="stack">
      <Card className="center hero">
        <div className="mark">€</div>
        <p className="eyebrow">Send money like a message</p>
        <h1>Money between friends.</h1>
        <p className="muted">
          Send a link. They tap it. That's it — no app, no account, no fuss.
        </p>
        <Button block busy={busy} onClick={start}>
          Get started
        </Button>
      </Card>
      <p className="fineprint muted center">
        <span className="badge">Test money</span> Not real.
      </p>
    </div>
  );
}
