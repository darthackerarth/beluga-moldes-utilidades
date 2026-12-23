import type { Product, ProductCategory } from "../types/product";

export const mesa: ProductCategory = {
  id: "mesa",
  title: "Utilidades de mesa",
  shortTitle: "Utilidades de mesa",
  description: "Copos, suportes, pratos e talheres.",
  image: "/images/mesa/angra.jpg",
  imageAlt: "Copos altos da série Angra em amarelo, verde e azul",
};

const copo = "Injetado em poliestireno ou Sangel. Também em polipropileno.";
const caixa = "Embalagem com 24 unidades";
const pendente = "Especificações pendentes de confirmação.";

type Item = Pick<Product, "slug" | "title" | "description" | "details" | "highlights" | "imageAlt" | "secondPhoto"> & { file?: string };

function produto({ file, ...item }: Item): Product {
  return {
    ...item,
    id: item.slug,
    categoryId: "mesa",
    demonstrative: false,
    image: `/images/mesa/${file ?? item.slug}.jpg`,
  };
}

export const utilidades = [
  produto({
    slug: "angra",
    title: "Série Angra",
    description: "Copo alto para água ou refrigerante.",
    details: copo,
    highlights: ["380 ml", caixa],
    imageAlt: mesa.imageAlt,
  }),
  produto({
    slug: "buzios",
    title: "Série Búzios",
    description: "Copo para caipirinha ou suco.",
    details: copo,
    highlights: ["400 ml", caixa],
    imageAlt: "Três copos Búzios lado a lado em vermelho, amarelo e tom claro",
  }),
  produto({
    slug: "parati",
    title: "Série Parati",
    description: "Copo pequeno para água ou refrigerante, próprio para crianças.",
    details: copo,
    highlights: ["280 ml", caixa],
    imageAlt: "Copo Parati amarelo deitado ao lado de copos azul e verde",
  }),
  produto({
    slug: "guaruja",
    title: "Série Guarujá",
    description: "Copo para whisky com acabamento liso ou texturizado.",
    details: "Injetado em Sangel. Também em policarbonato cristal, sob encomenda.",
    highlights: ["380 ml", "Embalagem com 6 unidades"],
    file: "guaruja-liso",
    imageAlt: "Dois copos baixos Guarujá com acabamento liso e base espessa",
    secondPhoto: {
      image: "/images/mesa/guaruja-texturizado.jpg",
      imageAlt: "Copos Guarujá para whisky com superfície texturizada",
    },
  }),
  produto({
    slug: "sauipe",
    title: "Série Sauípe",
    description: "Copo para água ou refrigerante.",
    details: copo,
    highlights: ["380 ml", caixa],
    imageAlt: "Copo Sauípe claro deitado ao lado de copos âmbar e azul",
  }),
  produto({
    slug: "camboriu",
    title: "Série Camboriú",
    description: "Suporte para copos descartáveis.",
    details: copo,
    highlights: ["Embalagem com 12 unidades, metade lisas e metade texturizadas"],
    file: "camboriu-translucido",
    imageAlt: "Suportes Camboriú translúcidos, um deles com copo descartável branco",
    secondPhoto: {
      image: "/images/mesa/camboriu-colorido.jpg",
      imageAlt: "Suportes Camboriú coloridos com abertura curva na lateral",
    },
  }),
  produto({
    slug: "garfos-coloridos",
    title: "Garfos coloridos",
    description: "Garfos plásticos em diversas cores.",
    details: pendente,
    highlights: [],
    imageAlt: "Garfos plásticos de várias cores alinhados sobre uma superfície clara",
  }),
  produto({
    slug: "pratos-coloridos",
    title: "Pratos coloridos",
    description: "Pratos plásticos em diversas cores.",
    details: pendente,
    highlights: [],
    imageAlt: "Seis pratos plásticos redondos de cores diferentes em duas colunas",
  }),
];
