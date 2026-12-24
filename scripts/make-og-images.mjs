// Draws the 1200×630 link-preview cards in public/og/ with a headless Chromium browser.
// Run after changing the photo or the wording below: node scripts/make-og-images.mjs
// Set BROWSER=/path/to/chrome if Edge or Chrome is not found.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const CARDS = {
  'academic-en': ['Zarin Tasnim', 'Education, global development<br>& digital business', 'Tokyo International University · Class of 2027'],
  'academic-ja': ['ザリン・タスニム', '教育・国際開発・<br>デジタルビジネス', '東京国際大学 · 2027年卒業予定'],
  'teacher-en': ['Zarin Tasnim', 'English teacher<br>& ALT candidate in Japan', 'TOEIC 880 · IELTS Speaking 7.0'],
  'teacher-ja': ['ザリン・タスニム', '英語指導・<br>ALT志望', 'TOEIC 880 · IELTS スピーキング 7.0'],
};

const browser = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('No Chrome or Edge found; set BROWSER=/path/to/it');

const photo = `data:image/jpeg;base64,${readFileSync('public/zarin.jpg').toString('base64')}`;
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
mkdirSync('public/og', { recursive: true });

for (const [file, [name, headline, foot]] of Object.entries(CARDS)) {
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;width:1200px;height:630px;overflow:hidden;display:flex;align-items:center;gap:56px;
      padding:0 80px;box-sizing:border-box;color:#1f2a44;background:#fbf8f0;
      background-image:linear-gradient(rgba(64,104,168,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(64,104,168,.18) 1px,transparent 1px);
      background-size:40px 40px;font-family:'Yu Gothic','Hiragino Sans',sans-serif}
    div{flex:1}
    h1{margin:0;font:700 76px/1.1 Georgia,'Yu Gothic',serif}
    h2{margin:28px 0;font-size:40px;line-height:1.35;color:#c8323c}
    p{margin:0;font-size:27px;color:#4c5670}
    img{width:336px;height:420px;object-fit:cover;border:16px solid #fffdf7;border-bottom-width:40px;
      box-shadow:0 18px 36px -16px rgba(31,42,68,.5);transform:rotate(2deg)}
  </style><div><h1>${name}</h1><h2>${headline}</h2><p>${foot}</p></div><img src="${photo}">`;
  const page = join(tmp, `${file}.html`);
  writeFileSync(page, html);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', `--user-data-dir=${join(tmp, 'profile')}`,
    `--screenshot=${resolve('public/og', `${file}.png`)}`, `file:///${page.replaceAll('\\', '/')}`,
  ], { stdio: 'ignore' });
  console.log(`public/og/${file}.png`);
}
rmSync(tmp, { recursive: true, force: true, maxRetries: 5 });
