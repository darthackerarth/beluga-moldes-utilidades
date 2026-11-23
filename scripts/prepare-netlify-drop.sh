#!/usr/bin/env bash
set -Eeuo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."
trap 'printf "\nERRO: a preparação falhou. Nenhum novo pacote deve ser publicado.\n" >&2' ERR

printf 'Gerando a exportação estática da Beluga...\n'
npm run build
npm run verify:export

python3 - <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path('out')
if not (root / 'index.html').is_file():
    raise SystemExit('ERRO: out/index.html não existe. O build precisa terminar com sucesso.')
destination = Path('dist/beluga-netlify-drop.zip')
destination.parent.mkdir(exist_ok=True)
temporary = destination.with_suffix('.zip.tmp')
with ZipFile(temporary, 'w', ZIP_DEFLATED) as archive:
    for file in sorted(root.rglob('*')):
        if file.is_file():
            archive.write(file, file.relative_to(root).as_posix())
with ZipFile(temporary) as archive:
    assert archive.testzip() is None, 'ERRO: arquivo ZIP corrompido.'
    assert 'index.html' in archive.namelist(), 'ERRO: index.html não está na raiz do ZIP.'
    assert not any(name.startswith('out/') for name in archive.namelist()), 'ERRO: pasta out extra no ZIP.'
temporary.replace(destination)
print(f'Pronto: {destination} ({destination.stat().st_size / 1024 / 1024:.2f} MB)')
print('Envie este ZIP ou arraste a pasta out diretamente para o Netlify Drop.')
PY
