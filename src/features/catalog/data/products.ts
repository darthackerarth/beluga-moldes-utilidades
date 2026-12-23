import type { Product } from "../types/product";
import { utilidades } from "./mesa";
export const prints = [
  "Nossa Senhora Aparecida",
  "Milagre da Menina Cega",
  "Milagre das Velas",
  "Milagre da Pesca",
  "Milagre da Libertação do Escravo",
];
export const products: Product[] = [
  ...utilidades,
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
