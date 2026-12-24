import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ui } from './ui.js';
import { content } from './content.js';
import { ROUTES, routeFromPath } from './routes.js';

export const LANGUAGES = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'ja', short: '日本語', label: '日本語' },
];

// URLs are listed in routes.js, so links and the browser back/forward buttons just work.
const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [route, setRoute] = useState(() => routeFromPath(window.location.pathname));
  const { lang, variant } = route;

  useEffect(() => {
    const onPopState = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const go = useCallback((next, hash) => {
    window.history.pushState({}, '', ROUTES[next.variant][next.lang] + hash);
    setRoute(next);
  }, []);

  // Keep the current section (#teaching etc.) when switching language.
  const setLang = useCallback(
    (next) => {
      if (next !== lang) go({ variant, lang: next }, window.location.hash);
    },
    [go, lang, variant],
  );

  // A different portfolio starts again from the top.
  const setVariant = useCallback(
    (next) => {
      if (next === variant) return;
      go({ variant: next, lang }, '');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [go, lang, variant],
  );

  // Keep the document metadata in sync with the active language.
  useEffect(() => {
    document.documentElement.lang = lang;
    const { title, description } = ui[variant][lang].meta;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [lang, variant]);

  const value = useMemo(
    () => ({ lang, setLang, variant, setVariant, t: ui[variant][lang], content: content[variant][lang] }),
    [lang, setLang, variant, setVariant],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}
