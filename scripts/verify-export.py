"""Check the actual exported HTML, local links, image/font/script assets and sitemap."""
import os
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / 'out'
REQUIRED = ['index.html', 'sobre/index.html', 'solucoes/index.html',
            'revendedores/index.html', 'formulario.html', '_redirects', 'favicon.ico', 'produtos/index.html', 'contato/index.html', 'privacidade/index.html',
            'creditos/index.html', '404.html', 'sitemap.xml', 'robots.txt', '_headers',
            'icon.svg', 'apple-icon.png', 'fonts/inter-latin.woff2', 'fonts/manrope-latin.woff2']
errors = []
for item in REQUIRED:
    if not (ROOT / item).is_file():
        errors.append(f'Arquivo obrigatório ausente: {item}')

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.ids, self.images, self.h1 = [], set(), [], 0
        self.lang, self.title, self.description = None, False, False
    def handle_starttag(self, tag, attributes):
        a = dict(attributes)
        if 'id' in a:
            self.ids.add(a['id'])
        if tag == 'html': self.lang = a.get('lang')
        if tag == 'title': self.title = True
        if tag == 'meta' and a.get('name') == 'description': self.description = bool(a.get('content'))
        if tag == 'h1': self.h1 += 1
        if tag == 'img': self.images.append(a)
        if tag in ('a', 'link') and a.get('href'): self.links.append(a['href'])
        if tag in ('img', 'script') and a.get('src'): self.links.append(a['src'])

pages = {}
for path in ROOT.rglob('*.html'):
    parser = Page()
    parser.feed(path.read_text())
    pages[path] = parser
    if parser.lang != 'pt-BR': errors.append(f'{path.relative_to(ROOT)}: idioma incorreto')
    if parser.h1 != 1: errors.append(f'{path.relative_to(ROOT)}: esperado exatamente um h1; encontrado {parser.h1}')
    if not parser.title or not parser.description: errors.append(f'{path.relative_to(ROOT)}: metadados ausentes')
    for im in parser.images:
        if 'alt' not in im: errors.append(f'{path.relative_to(ROOT)}: imagem sem alt')
        if im.get('src', '').startswith('http'): errors.append(f'{path.relative_to(ROOT)}: imagem externa')

def target_path(url, current):
    path = unquote(urlsplit(url).path)
    path = path.removeprefix(os.getenv("NEXT_PUBLIC_BASE_PATH", ""))
    target = ROOT / path.lstrip('/') if path.startswith('/') else current.parent / path
    if not path: target = current
    if target.is_dir(): target = target / 'index.html'
    return target

for path, parser in pages.items():
    for link in parser.links:
        url = urlsplit(link)
        if url.scheme or url.netloc: continue
        target = target_path(link, path)
        if not target.is_file(): errors.append(f'{path.relative_to(ROOT)}: link/arquivo não encontrado {link}')
        if url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
            errors.append(f'{path.relative_to(ROOT)}: âncora inexistente {link}')

for css in ROOT.rglob('*.css'):
    for asset in re.findall(r'url\([\x27\x22]?([^\x27\x22)]+)', css.read_text()):
        if asset.startswith(('data:', 'http:','https:')): continue
        if not target_path(asset, css).is_file(): errors.append(f'CSS: arquivo ausente {asset}')

sitemap = ROOT / 'sitemap.xml'
if sitemap.exists():
    tree = ET.parse(sitemap)
    for loc in tree.findall('.//{*}loc'):
        if not target_path(loc.text, ROOT / 'index.html').is_file(): errors.append(f'Sitemap: rota ausente {loc.text}')

product_pages = list((ROOT / 'produtos').glob('*/index.html'))
if len(product_pages) != 7: errors.append('Esperadas sete páginas estáticas de produto.')
if not list((ROOT / '_next/static').rglob('*.js')): errors.append('JavaScript estático não encontrado.')
if errors:
    raise SystemExit('\n'.join(errors))
print(json.dumps({'status': 'OK', 'html_pages': len(pages), 'product_detail_pages': len(product_pages),
                  'checks': ['required files', 'internal links and anchors', 'local assets', 'CSS assets',
                             'sitemap routes', 'language', 'headings', 'metadata', 'image alt text']}, ensure_ascii=False, indent=2))
