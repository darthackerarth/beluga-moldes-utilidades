# Evolução para e-commerce

## Fundação atual

O site é uma vitrine estática. Não tem preços, estoque, carrinho, contas, pagamentos, pedido simulado ou API de execução. Os dados demonstrativos ficam separados das páginas.

- `types/product.ts`: contratos `Product`, `ProductCategory`, `CatalogQuery` e `CatalogService`.
- `data/`: produtos e categorias locais, explicitamente demonstrativos.
- `services/catalog.ts`: adaptador assíncrono local. Páginas recebem o mesmo contrato independentemente da fonte.
- `components/product-catalog.tsx`: filtro no navegador, sem dependência do provedor.
- `components/products/product-card.tsx`: apresentação reutilizável.
- `app/produtos/[slug]/page.tsx`: páginas materializadas por `generateStaticParams`.

## Integração proposta

1. Confirmar catálogo, taxonomia, unidades, materiais, dimensões, fotos autorizadas e identificadores permanentes. Substituir referências demonstrativas por produtos reais com revisão editorial.
2. Escolher plataforma de comércio e CMS conforme orçamento, operação e integrações fiscais/logísticas. Criar um adaptador `CatalogService` que converta os dados do provedor para o modelo da interface. Validar entradas e tratar falhas no adaptador; não levar objetos específicos do provedor aos componentes.
3. Introduzir contratos comerciais separados: `ProductVariant` com SKU e atributos; `InventoryAvailability`; `Money` com moeda e valor inteiro em centavos. Usar IDs estáveis e slugs editoriais. Não acrescentar preços fictícios às referências atuais.
4. Adicionar módulos `features/cart`, `features/customer`, `features/checkout` e `features/orders`. O carrinho guarda IDs de variantes e quantidades; confirmar preço, disponibilidade e regras no backend antes do pagamento.
5. Usar autenticação e checkout hospedados pelo provedor ou um backend próprio, com gestão segura de sessão. Chaves privadas, regras comerciais e chamadas administrativas nunca pertencem ao bundle público.
6. Integrar gateway de pagamento, frete, tributos, confirmação e gerenciamento de pedidos pelo backend. Validar assinaturas de webhooks, idempotência e transições de estado; não confiar na página de sucesso como prova de pagamento.
7. Administrar produtos, imagens, inventário, variantes e pedidos pelo painel do provedor/CMS com permissões por função e trilha de auditoria. Não implementar administração no site estático público.

## Limites da exportação estática

O catálogo pode continuar estático com dados buscados **durante o build**. Mudanças de produto ou novos slugs exigem novo build/deploy, acionável por webhook do CMS. Falhas de acesso no build devem interromper a publicação, preservando a versão publicada.

Estoque, preço final, carrinho autenticado e pagamento exigem serviços externos disponíveis em tempo real. Isso pode coexistir com o frontend estático, por APIs públicas apropriadas e checkout hospedado, desde que CORS, autenticação e limites estejam definidos. Se houver necessidade de sessões próprias, renderização por usuário ou rotas privadas no mesmo domínio, migrar o modo de hospedagem do Next.js para runtime compatível; remover `output: export` nessa fase. Componentes e contratos do catálogo permanecem reutilizáveis.

## Critérios para lançamento comercial

Validar variantes, disponibilidade concorrente, alteração de preços, expiração de carrinho, frete, impostos, pedidos duplicados, recusas e reembolso. Testar checkout em sandbox e em dispositivos reais, acessibilidade, SEO de produtos reais, contingência, suporte e observabilidade. Revisar privacidade conforme os tratamentos efetivos. Ativar cada módulo somente quando sua operação estiver pronta; não exibir compras desabilitadas nesta vitrine.
