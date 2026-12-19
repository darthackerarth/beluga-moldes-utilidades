# Verificação da reestruturação

- Node 24, instalação pelo lockfile, typecheck e lint sem avisos. A auditoria apontou cross-spawn e minimatch na cadeia do ESLint. Após atualização compatível, npm audit reportou zero vulnerabilidades.
- `npm run deploy:drop` gera e valida a exportação e o ZIP localmente. O verificador cobre 19 HTML, incluindo páginas técnicas, sete fichas, arquivos locais, âncoras, títulos, idioma, textos alternativos e sitemap. Os sete destinos externos distintos dos créditos responderam HTTP 200.
- Com `npm run preview`, Chromium e Playwright Python instalados, executar `python scripts/check-browser.py`. Nos testes com Chromium 156, 19 arquivos em 320, 375, 768, 1024, 1440 e 1920 px passaram sem excesso horizontal, erros de execução ou falhas de imagens presentes. Foram conferidos menu móvel, Escape, filtros, seleção de área, obrigatoriedade e 31 URLs de consulta com assunto, acentos e caracteres especiais. O WhatsApp não foi acionado para envio real.
- Em build separado com NEXT_PUBLIC_NETLIFY_FORMS=true, os três POSTs locais continham o nome comercial e campos compatíveis com o formulário de detecção. O servidor Python estático devolve 501 para POST. O teste cobre a construção da requisição. O recebimento real depende da Netlify e não foi testado. A exportação final mantém essa opção desligada.

## Antes da publicação

Confirmar os canais, a identidade, as fotografias, os termos comerciais e a privacidade. Conferir redirects da Netlify, captura, notificações, indexação, compartilhamento e funcionamento em dispositivos reais, Safari e Firefox. O processamento dos JPGs depende dos originais. Não houve implantação em produção.
