import { useEffect, useState } from 'react';
import { CocoCashuProvider } from '@cashu/coco-react';
import { AppProvider, useApp } from './state';
import { Spinner } from './components/ui';
import { ThemeToggle } from './components/ThemeToggle';
import { cocoConfig } from './lib/coco';
import Welcome from './views/Welcome';
import Home from './views/Home';
import Send from './views/Send';
import Claim from './views/Claim';

function parseRoute(): string[] {
  return window.location.hash
    .replace(/^#\/?/, '')
    .split('/')
    .filter(Boolean)
    .map((part) => decodeURIComponent(part));
}

function useRoute(): string[] {
  const [parts, setParts] = useState<string[]>(parseRoute);
  useEffect(() => {
    const onChange = () => setParts(parseRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return parts;
}

function Boot() {
  return (
    <div className="boot">
      <Spinner />
    </div>
  );
}

function BootError({ error }: { error: Error }) {
  return (
    <div className="boot">
      <div className="card">
        <p className="error">Could not start the wallet.</p>
        <p className="fineprint muted">{error.message}</p>
      </div>
    </div>
  );
}

function Shell() {
  const { status, started, error, clearError } = useApp();
  const route = useRoute();

  if (status === 'loading') return <Boot />;

  const name = route[0] ?? '';
  let content;
  if (name === 'claim') {
    content = <Claim token={route[1] ?? ''} />;
  } else if (!started) {
    content = <Welcome />;
  } else if (name === 'send') {
    content = <Send />;
  } else {
    content = <Home />;
  }

  return (
    <div className="app">
      <div className="page-glow" aria-hidden="true" />
      <header className="topbar">
        <div className="topbar__inner">
          <a className="brand" href="#/">
            <span className="brand__mark">B</span>
            <span className="brand__word">biggo</span>
          </a>
          <ThemeToggle />
        </div>
      </header>
      <main className="content">{content}</main>
      <footer className="footer">
        <span className="fineprint">A link is the money.</span>
        <span className="fineprint">Test network</span>
      </footer>
      {error ? (
        <div className="toast" role="alert">
          <span>{error}</span>
          <button type="button" className="link" onClick={clearError}>
            Dismiss
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default function App() {
  return (
    <CocoCashuProvider
      config={cocoConfig}
      fallback={<Boot />}
      errorFallback={(error) => <BootError error={error} />}
    >
      <AppProvider>
        <Shell />
      </AppProvider>
    </CocoCashuProvider>
  );
}
