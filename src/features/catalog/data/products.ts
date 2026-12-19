import type { Product } from "../types/product";
const materials = "Poliestireno, Sangel ou polipropileno";
function series(
  slug: string,
  name: string,
  description: string,
  units = 24,
  details = materials,
): Product {
  return {
    id: slug,
    slug,
    title: "Série " + name,
    categoryId: slug === "camboriu" ? "suportes" : "copos",
    description,
    details,
    highlights: [`Embalagem com ${units} unidades`],
  };
}
export const prints = [
  "Nossa Senhora Aparecida",
  "Milagre da Menina Cega",
  "Milagre das Velas",
  "Milagre da Pesca",
  "Milagre da Libertação do Escravo",
];
export const products: Product[] = [
  series(
    "guaruja",
    "Guarujá",
    "Copo para whisky · 380 ml",
    6,
    "Sangel liso ou texturizado. Policarbonato cristal sob encomenda.",
  ),
  series("angra", "Angra", "Copo alto para água e refrigerante · 380 ml"),
  series("buzios", "Búzios", "Copo para caipirinha e suco · 400 ml"),
  series("sauipe", "Sauípe", "Copo para água e refrigerante · 380 ml"),
  series("parati", "Parati", "Copo pequeno para água e refrigerante · 280 ml"),
  series(
    "camboriu",
    "Camboriú",
    "Suporte para copos descartáveis",
    12,
    materials +
      ". Metade dos suportes lisos e metade texturizados. Use também como porta-doces ou lembrancinha de festa.",
  ),
  {
    id: "santa",
    slug: "copo-da-santa",
    title: "Copo da Santa — Nossa Senhora Aparecida",
    categoryId: "religiosos",
    description:
      "Coleção com cinco estampas e opções de tampas brancas ou marrons.",
    details:
      "Consulte combinações para lojas de artigos religiosos, presentes e lembranças, distribuidores, revendedores e organizadores de eventos religiosos.",
    highlights: prints,
  },
];
