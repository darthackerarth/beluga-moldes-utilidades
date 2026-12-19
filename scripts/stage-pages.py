"""Espelha o build para a origem atual do GitHub Pages."""
from pathlib import Path
from shutil import copy2
import json

root = Path('out')
assert (root / '.nojekyll').exists()
include = ['_next']
for file in root.rglob('*'):
    if not file.is_file() or file.name in {'.nojekyll', '_headers', '_redirects'}:
        continue
    target = file.relative_to(root)
    if target.parts[0] == '_not-found':
        continue
    if target.name.startswith('__'):
        include.append(str(target))
    target.parent.mkdir(parents=True, exist_ok=True)
    copy2(file, target)
exclude = ['src','scripts','public','docs','node_modules','out','dist','README.md',
           'package.json','package-lock.json','tsconfig.json','netlify.toml',
           'eslint.config.mjs','postcss.config.mjs','next-env.d.ts','next.config.ts']
Path('_config.yml').write_text('include: '+json.dumps(sorted(include))+'\nexclude: '+json.dumps(exclude)+'\n')
