import type { Product } from "../types/product";

/** Exemplos editoriais, sem estoque, preço ou promessa de fornecimento. */
export const products: readonly Product[] = [
  {
    id: "demo-01",
    slug: "molde-de-injecao",
    title: "Molde de injeção plástica",
    categoryId: "moldes",
    description:
      "Referência de ferramental para a transformação de termoplásticos.",
    details:
      "Um exemplo visual de molde utilizado no processo de injeção de plástico. Geometria, material, dimensões e condições de fornecimento precisam ser definidos e confirmados para cada solicitação.",
    image: "/images/detail.webp",
    imageAlt: "Molde metálico aberto mostrando cavidades, guias e conexões",
    reference: "REF. DEMO 01",
    demonstrative: true,
    highlights: [
      "Aplicação a definir",
      "Configuração sob consulta",
      "Imagem de referência",
    ],
  },
  {
    id: "demo-02",
    slug: "molde-de-duas-cavidades",
    title: "Molde de duas cavidades",
    categoryId: "moldes",
    description:
      "Exemplo de configuração com cavidades para moldagem de peças plásticas.",
    details:
      "Referência ilustrativa de um ferramental com duas cavidades. Este item não representa um produto disponível: quantidade de cavidades, ciclo e compatibilidade dependem da análise de cada projeto.",
    image: "/images/cavities.webp",
    imageAlt:
      "Face de um molde de aço com duas cavidades e elementos de fixação",
    reference: "REF. DEMO 02",
    demonstrative: true,
    highlights: [
      "Duas cavidades na referência",
      "Especificações a confirmar",
      "Imagem de referência",
    ],
  },
  {
    id: "demo-03",
    slug: "carcacas-plasticas",
    title: "Carcaças plásticas",
    categoryId: "componentes",
    description:
      "Referências de peças com formas e pontos de encaixe definidos pelo projeto.",
    details:
      "Exemplos de carcaças plásticas moldadas por injeção. As fotografias são referências externas e não demonstram produção da Beluga. Materiais, acabamento e aplicação devem ser consultados.",
    image: "/images/components.webp",
    imageAlt: "Duas peças plásticas pretas com nervuras e encaixes",
    reference: "REF. DEMO 03",
    demonstrative: true,
    highlights: [
      "Material a definir",
      "Aplicação sob consulta",
      "Exemplo demonstrativo",
    ],
  },
  {
    id: "demo-04",
    slug: "elementos-de-moldagem",
    title: "Elementos de moldagem",
    categoryId: "moldes",
    description:
      "Detalhes de ferramental que ajudam a definir a geometria de componentes.",
    details:
      "Um recorte do universo de elementos de moldagem de peças plásticas. A fotografia mostra componentes de um molde e serve apenas como referência de apresentação do catálogo.",
    image: "/images/mold.webp",
    imageAlt:
      "Detalhe de componentes metálicos e superfícies usinadas de um molde",
    reference: "REF. DEMO 04",
    demonstrative: true,
    highlights: [
      "Geometria a definir",
      "Avaliação por projeto",
      "Imagem de referência",
    ],
  },
  {
    id: "demo-05",
    slug: "aplicacoes-em-injecao",
    title: "Aplicações em injeção",
    categoryId: "utilidades",
    description:
      "Referência do uso de ferramental em processos de transformação plástica.",
    details:
      "Apresentação ilustrativa de um molde em uma máquina de injeção. Não se trata de oferta de máquina ou de confirmação de equipamento próprio. O escopo de atendimento será validado pela Beluga.",
    image: "/images/machine.webp",
    imageAlt:
      "Ferramental montado na área de fechamento de uma injetora de plástico",
    reference: "REF. DEMO 05",
    demonstrative: true,
    highlights: [
      "Escopo a confirmar",
      "Atendimento sob consulta",
      "Máquina não comercializada",
    ],
  },
  {
    id: "demo-06",
    slug: "pecas-plasticas-de-encaixe",
    title: "Peças plásticas de encaixe",
    categoryId: "componentes",
    description:
      "Exemplos de geometrias plásticas voltadas à montagem de conjuntos.",
    details:
      "Uma referência de aplicação de peças plásticas em conjuntos. Requisitos dimensionais, montagem e acabamento devem ser definidos a partir da necessidade apresentada, sem especificações comerciais presumidas.",
    image: "/images/components.webp",
    imageAlt: "Peças de plástico injetado com regiões de encaixe e montagem",
    reference: "REF. DEMO 06",
    demonstrative: true,
    highlights: [
      "Encaixes a especificar",
      "Material sob consulta",
      "Exemplo demonstrativo",
    ],
  },
];
