import { useApp } from '../state';
import { Button, Card } from '../components/ui';

export default function Welcome() {
  const { start, busy } = useApp();

  return (
    <div className="stack">
      <Card className="center hero">
        <div className="gift">🎁</div>
        <h1>Money between friends.</h1>
        <p className="muted">
          Send a link. They tap it. That's it — no app, no account, no fuss.
        </p>
        <Button block busy={busy} onClick={start}>
          Get started
        </Button>
      </Card>
      <p className="fineprint muted center">This is test money. Not real.</p>
    </div>
  );
}
