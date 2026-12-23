import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Two looks: the default "notebook" (paper) and an optional "chalkboard".
// The notebook is always the default; only an explicit toggle is remembered.
const STORAGE_KEY = 'zt-board';
const THEME_COLORS = { notebook: '#fbf8f0', chalkboard: '#24403a' };

const ThemeModeContext = createContext(null);

const readSaved = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'chalkboard' ? 'chalkboard' : 'notebook';
  } catch {
    return 'notebook';
  }
};

export function ThemeModeProvider({ children }) {
  const [mode, setMode] = useState(readSaved);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[mode]);
  }, [mode]);

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === 'chalkboard' ? 'notebook' : 'chalkboard';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable — the choice just isn't remembered */
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle]);
  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>;
}

export const useThemeMode = () => useContext(ThemeModeContext);
