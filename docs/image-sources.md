# Imagens, fontes e licenças

Verificadas em 23 de novembro de 2026 nas páginas originais do Wikimedia Commons. Todas as fotografias retratam moldes para injeção de plástico, componentes plásticos ou sua aplicação em injetoras. São imagens externas de referência: **não representam instalações, equipamentos, produtos ou projetos da Beluga**. Essa distinção aparece nas páginas, nas legendas e no rodapé.

Os originais foram baixados, orientados conforme EXIF, redimensionados para no máximo 1600 × 1600 e convertidos em WebP (qualidade 83). Não há hotlinks. Os arquivos ficam em `public/images/`. O CSS pode recortar, reduzir a saturação e sobrepor tonalidade azul à fotografia.

| Arquivo local     | Obra e fonte original                                                                                                                      | Autor                                          | Licença                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- | --------------------------------------------------------------- |
| `detail.webp`     | [Injection mold - (6).jpg](<https://commons.wikimedia.org/wiki/File:Injection_mold_-_(6).jpg>)                                             | Bricetofly                                     | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)   |
| `mold.webp`       | [Injection mold - (1).jpg](<https://commons.wikimedia.org/wiki/File:Injection_mold_-_(1).jpg>)                                             | Bricetofly                                     | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)   |
| `cavities.webp`   | [Mold for injection plastic with two cavites.jpg](https://commons.wikimedia.org/wiki/File:Mold_for_injection_plastic_with_two_cavites.jpg) | Bricetofly                                     | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)   |
| `machine.webp`    | [Machine injection platique Engel (2).jpg](<https://commons.wikimedia.org/wiki/File:Machine_injection_platique_Engel_(2).jpg>)             | Bricetofly                                     | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)   |
| `components.webp` | [2 cavities injection molding.jpg](https://commons.wikimedia.org/wiki/File:2_cavities_injection_molding.jpg)                               | Topworks plastic mold (upload: Stevenchengcn1) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `social-card.jpg` | Composição própria com recorte de `Injection mold - (6).jpg` (fonte acima)                                                                 | Composição Beluga; fotografia Bricetofly       | Fotografia CC0 1.0                                              |

## Atribuição e compartilhamento

A versão `components.webp` e seus recortes permanecem disponíveis sob **CC BY-SA 4.0**, incluindo a atribuição a Topworks plastic mold / Stevenchengcn1, a indicação de alteração e a ligação para a licença. Os créditos são publicados em `/creditos/`, acessível pelo rodapé, inclusive no pacote estático. O restante do código não deriva dessa fotografia e não recebe automaticamente sua licença.

Os nomes e marcas eventualmente presentes nas fotografias pertencem aos respectivos titulares; não se sugere vínculo ou endosso. Para o site comercial definitivo, preferir fotografias autorizadas dos produtos e instalações reais da Beluga. Conferir autorização, direitos de marca e a licença de cada substituição; atualizar os créditos públicos e este documento.

## Tipografia e identidade

- **Inter**, Rasmus Andersson: [Google Fonts](https://github.com/google/fonts/tree/main/ofl/inter), SIL Open Font License 1.1. Arquivos `public/fonts/inter-latin.woff2` e `inter-LICENSE.txt`.
- **Manrope**, Mikhail Sharanda: [Google Fonts](https://github.com/google/fonts/tree/main/ofl/manrope), SIL Open Font License 1.1. Arquivos `public/fonts/manrope-latin.woff2` e `manrope-LICENSE.txt`.
- WOFF2 variáveis, subconjunto latino com caracteres portugueses, baixadas de `fonts.gstatic.com` a partir da folha oficial Google Fonts. Servidas localmente, sem conexão externa durante a navegação.
- Símbolo, wordmark, favicon e composição de compartilhamento: proposta criada para esta apresentação; não se afirma que seja uma identidade previamente aprovada pelo cliente.

## Material de Luciano

O novo SVG foi desenhado com base na prévia da baleia (0332). O repositório original não tinha marca oficial configurada. Confirmar o desenho com a Beluga. O cartão social histórico é uma composição do projeto anterior.

A prévia do catálogo (0337) permitiu conferir séries, embalagem, materiais e amostras aproximadas de cores. As prévias de 0338, 0339 e 0340 mostram os pares de Nossa Senhora Aparecida com Menina Cega, Velas e Pesca, respectivamente. Os JPGs não estavam acessíveis como arquivos. A foto de Libertação do Escravo (0341) e as orientações 0334 a 0336 não puderam ser verificadas visualmente. As capturas de orientações não entram no site.

1. Conferir a correspondência visual e a autorização dos originais antes do uso. Preservar os JPGs fora de public e do Git.
2. Para as mesmas composições das prévias, executar `node scripts/prepare-photos.mjs /caminho/dos/originais` na raiz após npm ci. O script usa sharp disponível com o Next, corrige a orientação, recorta e grava WebPs sem ampliar em `.qa/fotos`. Conferir cada recorte, sobretudo a legibilidade nas fotos pequenas do impresso. Solicitar fotos maiores se necessário.
3. Copiar apenas imagens aprovadas para `public/images/produtos/`. Os nomes das séries correspondem aos slugs. A galeria usa `menina-cega.webp`, `velas.webp`, `pesca.webp` e `libertacao.webp`. Preparar esta última manualmente após conferir a composição.
4. Rodar novo build e verificar as fichas. Ausências não resultam em imagens genéricas.
