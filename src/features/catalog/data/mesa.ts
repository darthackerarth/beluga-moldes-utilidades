import type { Product } from "../types/product";

const copo = "Injetado em poliestireno ou Sangel. Também em polipropileno.";
const caixa = "Embalagem com 24 unidades";
const pendente = "Especificações pendentes de confirmação.";

type Item = Omit<Product, "id" | "categoryId" | "images"> & {
  file?: string;
  imageAlt: string;
  secondPhoto?: { image: string; imageAlt: string };
};

function produto({ file, imageAlt, secondPhoto, ...item }: Item): Product {
  const images = [{ src: `/images/mesa/${file ?? item.slug}.jpg`, alt: imageAlt }];
  if (secondPhoto) images.push({ src: secondPhoto.image, alt: secondPhoto.imageAlt });
  let categoryId: Product["categoryId"] = "copos";
  if (item.slug === "camboriu") categoryId = "suportes";
  if (item.highlights.length === 0) categoryId = "mesa";
  return { ...item, id: item.slug, categoryId, images };
}

export const utilidades = [
  produto({
    slug: "angra",
    title: "Série Angra",
    description: "Copo alto para água ou refrigerante.",
    details: copo,
    highlights: ["380 ml", caixa],
    imageAlt: "Copos altos da série Angra em amarelo, verde e azul",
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
