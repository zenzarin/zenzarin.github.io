// The URL is the single source of truth for language and portfolio.
export const ROUTES = {
  academic: { en: '/', ja: '/ja/' },
  teacher: { en: '/sensei/', ja: '/ja/sensei/' },
};

// Also understands /sensei/ja/.
export function routeFromPath(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  return {
    lang: parts.includes('ja') ? 'ja' : 'en',
    variant: parts.includes('sensei') ? 'teacher' : 'academic',
  };
}
