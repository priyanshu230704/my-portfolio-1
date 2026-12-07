'use client';

import { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import { DARK_MODE_ENABLED } from '@/lib/theme';

type Theme = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

/*
 * The inline script in layout.tsx sets <html data-theme> before first paint
 * (saved choice, else the OS preference). That attribute is the source of
 * truth; React just subscribes to it.
 */
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function readTheme(): Theme {
  if (!DARK_MODE_ENABLED) return 'light';
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function writeTheme(theme: Theme) {
  if (!DARK_MODE_ENABLED) return;
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }
  listeners.forEach((fn) => fn());
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () =>
    DARK_MODE_ENABLED ? 'dark' : 'light',
  );

  const toggleTheme = useCallback(() => {
    writeTheme(readTheme() === 'dark' ? 'light' : 'dark');
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
