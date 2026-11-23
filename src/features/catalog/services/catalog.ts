import { products } from "../data/products";
import { categories } from "../data/categories";
import type { CatalogService } from "../types/product";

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
