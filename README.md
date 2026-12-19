# Beluga Moldes e Utilidades

Site institucional brasileiro com identidade industrial em azul, hero fotográfico, catálogo filtrável com seis séries, coleção religiosa e três fluxos de orçamento. Preparado para revisão pelo Netlify Drop e futura integração de comércio.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 e Lucide React. Inter e Manrope e cinco fotografias industriais servidas localmente. Dependências travadas pelo `package-lock.json`. Node.js 24 LTS e npm recomendados; Python 3 necessário para verificar e empacotar a exportação. Sem variáveis secretas ou backend para a demonstração.

## Instalação e desenvolvimento

```bash
npm ci
npm run dev
```

Abra `http://localhost:3000`. O projeto já está no repositório existente; não execute `git init`.

```bash
npm run typecheck     # TypeScript
npm run lint          # ESLint, sem avisos
npm run build         # Gera out/ com HTML, JS, CSS, imagens e fontes
npm run verify:export # Verifica arquivos, links, âncoras, assets e metadados exportados
npm run deploy:drop   # Build + verificação + ZIP de implantação
```

Para conferir exatamente a saída estática:

```bash
npm run preview
```

Abra `http://localhost:4173`. Não use `next start` para exportação estática. Não há API, Server Actions ou serviço Node em produção. Os Server Components são executados no build, não no host estático.

## Netlify Drop

1. Execute `npm run deploy:drop`.
2. O resultado é `dist/beluga-netlify-drop.zip`.
3. Arraste o ZIP para o Netlify Drop ou envie diretamente a pasta `out`.
4. `index.html` está na raiz do ZIP: não existe pasta `out` adicional dentro dele.

O script usa `set -Eeuo pipefail`, interrompe em caso de falha e só substitui o ZIP após verificar o novo arquivo. Não publique um ZIP antigo caso o comando falhe. `out/` e `dist/` são gerados, não versionados.

`netlify.toml` configura build/publicação para conexão futura via Git. `public/_headers` leva os cabeçalhos ao Drop, que recebe somente os arquivos exportados. Não há regra de SPA redirecionando tudo para a home: cada rota possui `index.html`, URLs usam barra final e existe `404.html`.

## Conteúdo e informações da empresa

Edite **`src/config/company.ts`** para nome, wordmark/logo, WhatsApp (DDI + DDD + número), e-mail, endereço, horários, redes sociais e `siteUrl`. Valores `null` ou listas vazias são placeholders intencionais. Nenhum contato real foi inventado. Canais ainda não configurados aparecem como pendentes, sem links falsos. Ao preencher contatos válidos, links `mailto:` e `wa.me` são ativados automaticamente no próximo build. Os contatos também podem ser definidos por `NEXT_PUBLIC_WHATSAPP` e `NEXT_PUBLIC_EMAIL` no build. Sem número, o visitante revisa o texto e seleciona o contato no WhatsApp. Nenhuma mensagem é enviada automaticamente.

Para receber pedidos pelo site, habilite a detecção de formulários da Netlify, configure notificações e confira se o formulário `comercial` de `public/formulario.html` foi detectado após a implantação de teste. Somente então defina `NEXT_PUBLIC_NETLIFY_FORMS=true` e gere outra exportação. Teste o recebimento antes do lançamento. Fora da Netlify, deixe essa variável ausente. Nenhuma variável pública deve conter credenciais.

`siteUrl: null` indica apresentação privada: metadados usam o domínio reservado `https://beluga.example`, há `noindex` e `robots.txt` bloqueia indexação. Antes da publicação comercial, defina `NEXT_PUBLIC_SITE_URL` com o domínio HTTPS completo (ou confirme a URL automática da Netlify em produção), faça novo build e confira canonical, Open Graph e `sitemap.xml`. Não se declara posse de domínio comercial fictício.

Textos ficam em `src/app`. Confirmar identidade/logo, escopo, catálogo e práticas reais de privacidade antes do lançamento definitivo. Não há certificações, anos de experiência, métricas, clientes ou capacidades fabricadas.

## Produtos e estrutura

```text
src/
  app/                 Páginas, metadados e rotas estáticas
  components/
    layout/            Marca, cabeçalho, rodapé e faixa de contato
    ui/                Botões, títulos, introduções e avisos
    home/              Hero
    products/          Card de produto reutilizável
  features/catalog/
    components/        Catálogo com filtros acessíveis
    data/              Categorias e produtos locais
    types/             Contratos independentes do provedor
    services/          Adaptador de catálogo
  config/              Configuração central da empresa
  lib/                 Links de contato e metadados
  styles/              Sistema visual e responsividade
```

Edite `src/features/catalog/data/products.ts` para alterar itens; IDs e slugs devem ser únicos. Edite `categories.ts` para as frentes de atuação. Preserve `CategoryId` em `types/product.ts` ao modificar a taxonomia. As páginas de detalhe são geradas automaticamente para cada slug no build. Ao mudar dados ou imagens, gere o pacote novamente. O catálogo não possui carrinho nem venda simulada.

O contrato assíncrono `CatalogService` permite trocar dados locais por um adaptador de API sem reescrever os cards. Veja [o plano de e-commerce](docs/ecommerce-roadmap.md) para estoque, variantes, autenticação, checkout, gateway, pedidos e administração.

## Imagens

Substitua arquivos em `public/images` por fotografias autorizadas e otimizadas, preferencialmente WebP; mantenha dimensões adequadas (aproximadamente 1200–1600 px, idealmente abaixo de 200 KB). Atualize caminhos e textos alternativos nos dados/componentes. Não use fotos de moldes culinários ou artesanato. As fotos industriais são ilustrativas e não retratam a empresa. A inclusão das fotografias comerciais está documentada em [Imagens](docs/image-sources.md).

Fontes, autores, licenças e alterações estão em [docs/image-sources.md](docs/image-sources.md) e na página pública `/creditos/`. `components.webp` permanece sob CC BY-SA 4.0; mantenha atribuição e licença em qualquer derivação. A composição Open Graph fica em `public/images/social-card.jpg` (1200 × 630).

## Páginas

`/`, `/sobre/`, `/solucoes/`, `/produtos/`, `/produtos/[slug]/`, `/revendedores/`, `/contato/`, `/privacidade/` e `/creditos/`, além de sitemap, robots e página 404.

## Qualidade

Foco visível, navegação por teclado, link de salto, menu com Escape e fechamento por interação externa, filtros com `aria-pressed` e contagem anunciada. Efeitos respeitam `prefers-reduced-motion`. Imagens têm proporção reservada e carregamento tardio, exceto as prioritárias. Fontes locais eliminam requisições ao Google durante a navegação.

Execute as verificações antes de cada entrega. A verificação da exportação não substitui revisão visual em navegador e dispositivos reais. Resultados desta implementação são registrados em [docs/qa.md](docs/qa.md).

## GitHub Pages

Execute `bash scripts/pages.sh` para gerar e validar a versão com o prefixo do projeto. A branch gh-pages contém somente a exportação com .nojekyll. Enquanto a origem for a raiz da branch de desenvolvimento, atualize também a cópia estática com `python scripts/stage-pages.py`. O arquivo _config.yml limita a publicação do Jekyll aos arquivos públicos. Não use essa cópia para a Netlify.
