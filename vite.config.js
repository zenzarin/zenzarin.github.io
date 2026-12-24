import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ui } from './src/i18n/ui.js';
import { ROUTES } from './src/i18n/routes.js';

// Each portfolio × language gets its own HTML file with its own title, description and
// link-preview tags, because LinkedIn, LINE etc. read the HTML without running the app.
// GitHub Pages has no rewrite rules, so this also makes /sensei/ a real page.
// Also emits dist/404.html as the SPA fallback. Assets use the absolute base "/".
const SITE = 'https://zenzarin.github.io';
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const PAGES = Object.entries(ROUTES).flatMap(([variant, paths]) =>
  Object.entries(paths).map(([lang, path]) => ({ variant, lang, path })),
);

function headTags({ variant, lang, path }) {
  const { title, description } = ui[variant][lang].meta;
  const image = `${SITE}/og/${variant}-${lang}.png`;
  const tags = [
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', 'Zarin Tasnim'],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', SITE + path],
    ['property', 'og:locale', lang === 'ja' ? 'ja_JP' : 'en_US'],
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', title],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', image],
  ];
  return [
    ...tags.map(([attr, key, value]) => `<meta ${attr}="${key}" content="${escape(value)}" />`),
    `<link rel="canonical" href="${SITE}${path}" />`,
    ...Object.entries(ROUTES[variant]).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${p}" />`),
  ].join('\n    ');
}

function renderPage(template, page) {
  const { title, description } = ui[page.variant][page.lang].meta;
  return template
    .replace('<html lang="en">', `<html lang="${page.lang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(description)}$2`)
    .replace('<!-- page-meta -->', headTags(page));
}

function localizedEntryPages() {
  let outDir = 'dist';
  return {
    name: 'localized-entry-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      for (const page of PAGES) {
        const dir = resolve(outDir, `.${page.path}`);
        mkdirSync(dir, { recursive: true });
        writeFileSync(resolve(dir, 'index.html'), renderPage(template, page));
      }
      writeFileSync(resolve(outDir, '404.html'), renderPage(template, PAGES[0]));
    },
  };
}

export default defineConfig({
  plugins: [react(), localizedEntryPages()],
  base: '/',
  build: { outDir: 'dist', sourcemap: false },
});
