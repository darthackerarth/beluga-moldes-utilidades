import type { MetadataRoute } from "next";
import { company } from "@/config/company";
import { catalogService } from "@/features/catalog/services/catalog";

export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await catalogService.listProducts();
  const paths = [
    "/",
    "/sobre/",
    "/solucoes/",
    "/produtos/",
    "/contato/",
    "/revendedores/",
    "/privacidade/",
    "/creditos/",
    ...products.map((product) => `/produtos/${product.slug}/`),
  ];
  return paths.map((path) => ({
    url: `${company.siteUrl ?? "https://beluga.example"}${path}`,
  }));
}
