export type CategoryId = "copos" | "suportes" | "religiosos" | "mesa";

export interface ProductCategory {
  id: CategoryId;
  shortTitle: string;
}

/** Modelo de apresentação independente do futuro provedor de comércio. */
export interface Product {
  id: string;
  slug: string;
  title: string;
  categoryId: CategoryId;
  description: string;
  details: string;
  images?: { src: string; alt: string; print?: string; lid?: string }[];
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
