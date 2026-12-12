import { useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

const storageKey = 'blue-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'dark';
  }

  const storedTheme = window.localStorage.getItem(storageKey);

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }

  return 'dark';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(storageKey, theme);
  }, [theme]);

  const isLight = theme === 'light';

  return (
    <div className="theme-toggle">
      <div className="theme-toggle-copy">
        <span className="theme-toggle-label">Darstellung</span>
        <span className="theme-toggle-state">{isLight ? 'Hell' : 'Dunkel'}</span>
      </div>

      <label className="theme-orbit-toggle" aria-label="Zwischen heller und dunkler Darstellung wechseln">
        <input
          className="theme-orbit-input"
          type="checkbox"
          checked={isLight}
          onChange={(event) => setTheme(event.target.checked ? 'light' : 'dark')}
        />

        <svg
          className="theme-orbit-svg"
          viewBox="0 0 80 80"
          role="img"
          aria-hidden="true"
        >
          <rect className="theme-orbit-frame" x="8" y="8" width="64" height="64" />
          <path className="theme-orbit-path" d="M 18 40 C 28 18, 52 18, 62 40 C 52 62, 28 62, 18 40 Z" />

          <g className="theme-orbit-rays">
            <path d="M40 14 V24" />
            <path d="M40 56 V66" />
            <path d="M14 40 H24" />
            <path d="M56 40 H66" />
          </g>

          <circle className="theme-orbit-trace" cx="24" cy="40" r="8" />
          <circle className="theme-orbit-ball" cx="24" cy="40" r="10" />
          <line className="theme-orbit-slash" x1="56" y1="20" x2="56" y2="60" />
        </svg>
      </label>
    </div>
  );
}
