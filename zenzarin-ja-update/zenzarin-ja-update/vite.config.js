import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ui } from './src/i18n/ui.js';

// After the build, emit:
//   dist/ja/index.html – Japanese entry point (lang, title and description set for
//                        search engines; the app also reads the language from the URL)
//   dist/404.html      – SPA fallback, because GitHub Pages has no rewrite rules
// Assets use the absolute base "/" so the same bundle works from / and /ja/.
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function localizedEntryPages() {
  let outDir = 'dist';
  return {
    name: 'localized-entry-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const ja = html
        .replace('<html lang="en">', '<html lang="ja">')
        .replace(/<title>.*?<\/title>/, `<title>${escape(ui.ja.meta.title)}</title>`)
        .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escape(ui.ja.meta.description)}$2`);
      mkdirSync(resolve(outDir, 'ja'), { recursive: true });
      writeFileSync(resolve(outDir, 'ja', 'index.html'), ja);
      writeFileSync(resolve(outDir, '404.html'), html);
    },
  };
}

export default defineConfig({
  plugins: [react(), localizedEntryPages()],
  base: '/',
  build: { outDir: 'dist', sourcemap: false },
});
