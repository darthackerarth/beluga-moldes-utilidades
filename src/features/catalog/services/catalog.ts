import { existsSync } from "node:fs";
import { prints, products as records } from "../data/products";
import { categories } from "../data/categories";
import type { CatalogService } from "../types/product";

// Somente arquivos reais já revisados entram na exportação.
const products = records.map((product) => {
  const slugs =
    product.id === "santa"
      ? ["menina-cega", "velas", "pesca", "libertacao"]
      : [product.slug];
  const images = (product.images ?? slugs
    .map((slug, i) => ({
      src: "/images/produtos/" + slug + ".webp",
      print: product.id === "santa" ? prints[i + 1] : undefined,
      lid:
        product.id === "santa"
          ? ["pesca", "menina-cega"].includes(slug)
            ? "branca"
            : "marrom"
          : undefined,
      alt:
        product.id === "santa"
          ? product.title + " e " + prints[i + 1]
          : product.title + " — " + product.description,
    }))
    .filter(({ src }) => existsSync("public" + src)))
    .map((image) => ({
      ...image,
      src: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + image.src,
    }));
  return { ...product, images };
});

/** Substituir este adaptador por um provedor API; preservar os contratos da interface. */
export const catalogService: CatalogService = {
  async listProducts(query = {}) {
    const result = query.categoryId
      ? products.filter((product) => product.categoryId === query.categoryId)
      : products;
    return query.limit === undefined ? result : result.slice(0, query.limit);
  },
  async getProduct(slug) {
    return products.find((product) => product.slug === slug);
  },
  async listCategories() {
    return categories;
  },
};
