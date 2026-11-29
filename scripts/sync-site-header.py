#!/usr/bin/env python3
"""Keep static marketing headers identical without requiring client-side rendering."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1]
header = (root / '_includes/site-header.html').read_text().strip()
script = '<script defer src="/js/site-navigation.js"></script>'
changed = []
for page in sorted(root.rglob('*.html')):
    if any(part.startswith('.') or part == '_includes' for part in page.relative_to(root).parts):
        continue
    source = page.read_text()
    if '<header class="site-header">' not in source:
        continue
    updated, count = re.subn(r'<header class="site-header">.*?</header>', lambda _: header, source, flags=re.S)
    if count != 1:
        raise SystemExit(f'Expected one marketing header in {page}')
    if script not in updated:
        updated = updated.replace('</head>', script + '\n</head>', 1)
    if source != updated:
        changed.append(str(page.relative_to(root)))
        if '--check' not in sys.argv:
            page.write_text(updated)
if changed:
    print(('Out of sync: ' if '--check' in sys.argv else 'Updated: ') + ', '.join(changed))
    if '--check' in sys.argv:
        raise SystemExit(1)
else:
    print('Marketing headers are in sync.')
