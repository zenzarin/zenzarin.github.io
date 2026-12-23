"""Rebuild the tiny Japanese font subset used for the hanko seal and Japanese labels.

The full Zen Maru Gothic Japanese font is ~1.5 MB; the site only needs a few dozen
characters. Run this after adding new Japanese text to src/:

    pip install fonttools brotli
    npm install
    python scripts/subset-jp-font.py

Characters missing from the subset still display — the browser falls back to a
system Japanese font for them.
"""
import glob
import subprocess
import sys
import tempfile

SRC = 'node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-700-normal.woff2'
OUT = 'src/fonts/zen-maru-gothic-jp-subset-700.woff2'

text = ''.join(open(f, encoding='utf8').read() for f in glob.glob('src/**/*.js*', recursive=True))
chars = sorted({c for c in text if 0x2E80 <= ord(c) <= 0x9FFF or 0xFF00 <= ord(c) <= 0xFFEF})

with tempfile.NamedTemporaryFile('w', encoding='utf8', suffix='.txt', delete=False) as f:
    f.write(''.join(chars))

subprocess.run(
    [sys.executable, '-m', 'fontTools.subset', SRC, f'--text-file={f.name}', '--flavor=woff2', f'--output-file={OUT}'],
    check=True,
)
print(f'{len(chars)} characters → {OUT}')
