"""Rebuild the small Japanese font subsets used by the site.

The full Japanese fonts are 1.5 MB+ each; the site only needs the characters it
actually uses. Run this after adding or changing Japanese text in src/:

    pip install fonttools brotli
    npm install
    python scripts/subset-jp-font.py

Characters missing from the subsets still display — the browser falls back to a
system Japanese font for them.
"""
import glob
import subprocess
import sys
import tempfile

FONTS = [
    # (source in node_modules, output in src/fonts)
    ('@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-400-normal.woff2', 'zen-maru-gothic-jp-subset-400.woff2'),
    ('@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal.woff2', 'zen-maru-gothic-jp-subset-700.woff2'),
    # Klee One: a "classroom handwriting" font for the margin notes in Japanese.
    ('@fontsource/klee-one/files/klee-one-japanese-600-normal.woff2', 'klee-one-jp-subset-600.woff2'),
]

text = ''.join(open(f, encoding='utf8').read() for f in glob.glob('src/**/*.js*', recursive=True))
chars = sorted({c for c in text if 0x2E80 <= ord(c) <= 0x9FFF or 0xFF00 <= ord(c) <= 0xFFEF})

with tempfile.NamedTemporaryFile('w', encoding='utf8', suffix='.txt', delete=False) as f:
    f.write(''.join(chars))

for src, out in FONTS:
    subprocess.run(
        [
            sys.executable, '-m', 'fontTools.subset', f'node_modules/{src}',
            f'--text-file={f.name}', '--flavor=woff2', f'--output-file=src/fonts/{out}',
        ],
        check=True,
    )
    print(f'{len(chars)} characters → src/fonts/{out}')
