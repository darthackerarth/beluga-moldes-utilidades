export type CategoryId = "moldes" | "componentes" | "utilidades" | "mesa";

export interface ProductCategory {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

/** Modelo de apresentação independente do futuro provedor de comércio. */
export interface Product {
  id: string;
  slug: string;
  title: string;
  categoryId: CategoryId;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  reference?: string;
  secondPhoto?: { image: string; imageAlt: string };
  demonstrative: boolean;
  highlights: readonly string[];
}

export interface CatalogQuery {
  categoryId?: CategoryId;
  limit?: number;
}
export interface CatalogService {
  listProducts(query?: CatalogQuery): Promise<readonly Product[]>;
  getProduct(slug: string): Promise<Product | undefined>;
  listCategories(): Promise<readonly ProductCategory[]>;
}
