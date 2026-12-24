# Zarin Tasnim · Portfolio

Academic portfolio for **Zarin Tasnim** — educator, undergraduate researcher and Digital
Business & Innovation student at Tokyo International University.
Built with **React + Vite + Framer Motion** and plain CSS, deployed to **GitHub Pages**.
Two portfolios, switched with the Academic / Teacher toggle, each in two languages:

| | English | Japanese |
| --- | --- | --- |
| Academic | <https://zenzarin.github.io/> | <https://zenzarin.github.io/ja/> |
| Teacher | <https://zenzarin.github.io/sensei/> | <https://zenzarin.github.io/ja/sensei/> |

**Design:** a Japanese school notebook — 方眼 grid paper with a red margin line, a red
*hanko* seal (ザリン) as the logo, a washi-taped polaroid, sticky notes, a report card with
red-pen grades, *hanamaru* (花丸) on awards, and a toggle to **chalkboard mode**.
The footer is always a chalkboard ("Office hours").

## Getting started

```bash
npm install
npm run dev       # → http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Editing content

Academic text lives in `src/data/` (English) and `src/data/ja/` (Japanese, same order as the
English lists) — no component code needs to change:

| File | What it controls |
| --- | --- |
| `profile.js` | Name, hanko text, title, about paragraphs, interests, email, GitHub, sticky-note stats |
| `news.js` | Notice board (newest first — add a line when something happens) |
| `research.js` | Research role(s) and related coursework |
| `teaching.js` | Teaching roles and the "who I have taught" stage grid |
| `education.js` | Report card: GPA, courses & grades, scholarships, HSC/SSC |
| `languages.js` | Languages, English CEFR breakdown, digital skills |
| `awards.js` | Awards (with hanamaru) and "beyond the classroom" |
| `../i18n/ui.js` | Section names, button labels — and the few jokes (`notes`), in English and Japanese |
| `sensei/en.js`, `sensei/ja.js` | The whole teacher portfolio (it reuses schools, awards and languages from the academic files) |
| `public/zarin.jpg` | Photo |
| `public/og/` | Link-preview cards; rebuild with `node scripts/make-og-images.mjs` |

Styling is in `src/styles/global.css`; colours and fonts are CSS variables at the top.

### Fonts

Fonts are self-hosted (no Google Fonts request): Fraunces, Zen Maru Gothic and Caveat via
`@fontsource`. Japanese text uses small subsets of Zen Maru Gothic and Klee One (a classroom
handwriting font for the margin notes) — about 70–100 KB each instead of 1.5 MB+.
**After adding or changing Japanese text**, run `python scripts/subset-jp-font.py` (needs
`pip install fonttools brotli` and `npm install`). Missing characters still show in a system font.

## Deployment

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
