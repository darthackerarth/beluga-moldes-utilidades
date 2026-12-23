import { mesa } from "./mesa";
import type { ProductCategory } from "../types/product";

/** Categorias provisórias: confirmar escopo com a Beluga antes da publicação comercial. */
export const industrialCategories = [
  {
    id: "moldes",
    title: "Moldes para injeção plástica",
    shortTitle: "Moldes",
    description:
      "O ponto de partida para dar forma a componentes plásticos, com atenção à geometria e à aplicação de cada peça.",
    image: "/images/detail.webp",
    imageAlt: "Estrutura de um molde metálico de injeção plástica aberto",
  },
  {
    id: "componentes",
    title: "Componentes e peças plásticas",
    shortTitle: "Componentes plásticos",
    description:
      "Formas, encaixes e funcionalidades que conectam o projeto às necessidades de uso do produto.",
    image: "/images/components.webp",
    imageAlt: "Exemplos de carcaças plásticas pretas obtidas por injeção",
  },
  {
    id: "utilidades",
    title: "Soluções e utilidades industriais",
    shortTitle: "Utilidades industriais",
    description:
      "Um olhar para as necessidades da indústria e para as possibilidades de aplicação de moldes e materiais plásticos.",
    image: "/images/machine.webp",
    imageAlt:
      "Molde de injeção instalado em uma máquina de transformação de plástico",
  },
] as const satisfies readonly ProductCategory[];

export const categories = [mesa, ...industrialCategories];
