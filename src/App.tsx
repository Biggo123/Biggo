import { useEffect, useState } from 'react';
import { AppProvider, useApp } from './state';
import { Spinner } from './components/ui';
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

function Shell() {
  const { status, session, error, clearError } = useApp();
  const route = useRoute();

  if (status === 'loading') {
    return (
      <div className="boot">
        <Spinner />
      </div>
    );
  }

  const name = route[0] ?? '';
  let content;
  if (name === 'claim') {
    content = <Claim token={route[1] ?? ''} />;
  } else if (!session) {
    content = <Welcome />;
  } else if (name === 'send') {
    content = <Send />;
  } else {
    content = <Home />;
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#/">
          <span className="logo">💸</span>
          <span>Money</span>
        </a>
      </header>
      <main className="content">{content}</main>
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
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
