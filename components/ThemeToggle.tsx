'use client';

import { useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';

function subscribeTheme(onStoreChange: () => void): () => void {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

function getClientThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function getServerThemeSnapshot(): Theme {
  return 'dark';
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientThemeSnapshot,
    getServerThemeSnapshot,
  );

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('brahmand-theme', next);
    } catch {
      // Ignore storage failures in private browsing modes
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === 'light'}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="btn-secondary inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide"
    >
      <span
        className="inline-block h-2 w-2 rounded-full"
        style={{ backgroundColor: 'var(--accent-primary)' }}
        aria-hidden="true"
      />
      <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  );
}
