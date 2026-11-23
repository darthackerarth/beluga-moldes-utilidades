# Verificação da entrega

Data: 23 de novembro de 2026.

## Resultados

- Instalação final: `npm install` concluído; auditoria reportou **zero vulnerabilidades**. Next 16.4.6, React/React DOM 19.3.1, Tailwind 4.3.5 e Lucide React 1.78.0. ESLint 10.15.0 com plugins nativos compatíveis para Next, TypeScript e React Hooks, sem o conjunto legado de plugins com peer dependencies incompatíveis.
- `package-lock.json` corresponde às dependências e scripts de `package.json` (scripts não alteram a resolução de dependências).
- `npm run typecheck`: aprovado.
- `npm run lint`: aprovado, sem erros ou avisos.
- `npm run deploy:drop`: aprovado, incluindo build de produção, exportação, validação e empacotamento.
- O build confirmou todas as rotas como estáticas ou SSG, sem rotas dinâmicas de execução. Seis páginas de detalhe geradas por `generateStaticParams`.
- `npm run verify:export`: aprovado. Foram analisados 16 arquivos HTML (incluindo as representações de erro geradas pelo Next), seis detalhes de produto, arquivos obrigatórios, links internos, âncoras, arquivos locais de imagem/fonte/JS/CSS, rotas do sitemap, idioma, metadados, um h1 por documento e alt de imagens.
- Verificação HTTP: **101 arquivos** da exportação servidos com status 200 por servidor local temporário em loopback; conteúdos comparados byte a byte. Servidor encerrado após a verificação.
- ZIP: **101 entradas**, todas equivalentes aos arquivos de `out/`, verificadas byte a byte. `index.html` na raiz, sem diretório pai `out/`, integridade aprovada.
- Pacote: `dist/beluga-netlify-drop.zip`, **1.060.684 bytes**.
- SHA-256 do ZIP: `4c9e796d172578b3a3736adba32cd7fce912980269c3e833476c569441f887b2`.
- Script de implantação: sintaxe Bash aprovada. Falha de build simulada em diretório temporário com um executável npm de teste: código 42 propagado, mensagem clara de erro e nenhum ZIP criado.
- Contraste calculado para combinações principais: azul escuro/azul-claro 10,25:1; corpo cinza/branco 5,87:1; destaque azul no h1/azul-claro 3,45:1 (texto grande); rodapé 8,13:1. Foco específico em azul-claro nas áreas escuras.
- `git diff --check`: aprovado antes do commit.

## Limites de verificação

O host de acesso ao navegador conectado retornou **“The browser access host is unavailable”**. Não foram realizados testes visuais de desktop/mobile, interação de filtros/menu em navegador, medições de overflow em viewport, testes com leitor de tela ou Lighthouse. Responsividade, estados do menu, filtro acessível, foco e redução de movimento foram implementados e revisados no código; isso não equivale a execução em navegador. Recomenda-se revisar esses pontos nos dispositivos do cliente antes do lançamento comercial.

A primeira execução de build dentro do sandbox foi bloqueada na abertura de porta interna do Turbopack; os builds finais passaram com a permissão de execução necessária. O site exportado não precisa dessa permissão nem de runtime Node no host de publicação.

## Pendências de conteúdo e publicação

- Confirmar WhatsApp, e-mail, endereço, dias e horários, perfis oficiais e domínio publicado em `src/config/company.ts`.
- Validar identidade visual, missão, valores, categorias, catálogo real e escopo técnico.
- Substituir referências fotográficas por fotos próprias autorizadas quando disponíveis, atualizando licenças e créditos.
- Finalizar privacidade conforme processos reais da empresa e do provedor de hospedagem.
- O domínio reservado `beluga.example` e o bloqueio de indexação são intencionais nesta demonstração. Informar o domínio real e refazer o build antes da indexação pública.
- O pacote foi preparado localmente; não houve publicação em conta Netlify nem criação de hospedagem externa nesta execução.
