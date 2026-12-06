import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'dim';

const STORAGE_KEY = 'biggo.theme';

function readTheme(): Theme {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'dark' || value === 'dim' ? value : 'light';
  } catch {
    return 'light';
  }
}

const NEXT: Record<Theme, Theme> = {
  light: 'dark',
  dark: 'dim',
  dim: 'light',
};

const ICON: Record<Theme, string> = {
  light: '☀',
  dark: '☾',
  dim: '◐',
};

const LABEL: Record<Theme, string> = {
  light: 'Switch to dark theme',
  dark: 'Switch to dim theme',
  dim: 'Switch to light theme',
};

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* private mode may refuse storage; the session still works */
    }
  }, [theme]);

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme((current) => NEXT[current])}
      aria-label={LABEL[theme]}
      title={LABEL[theme]}
    >
      <span aria-hidden="true">{ICON[theme]}</span>
    </button>
  );
}
