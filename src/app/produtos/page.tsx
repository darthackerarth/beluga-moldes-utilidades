import { PageIntro } from "@/components/ui/page-intro";
import { ReferenceNote } from "@/components/ui/reference-note";
import { ProductCatalog } from "@/features/catalog/components/product-catalog";
import { catalogService } from "@/features/catalog/services/catalog";
import { ContactBanner } from "@/components/layout/contact-banner";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Produtos e aplicações",
  "Explore o catálogo demonstrativo da Beluga Moldes e Utilidades. Referências de moldes e peças plásticas, com informações sob consulta.",
  "/produtos/",
);
export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    catalogService.listProducts(),
    catalogService.listCategories(),
  ]);
  return (
    <>
      <PageIntro
        eyebrow="Produtos"
        title="Formas. Funções. Possibilidades."
        description="Explore referências de moldes, componentes e aplicações. Um catálogo para inspirar a conversa sobre as necessidades do seu projeto."
      />
      <section className="section catalog-section">
        <div className="container">
          <ReferenceNote>
            Catálogo demonstrativo, sem venda on-line. Itens e fotografias são
            referências ilustrativas; especificações e fornecimento devem ser
            confirmados pela Beluga.
          </ReferenceNote>
          <ProductCatalog products={products} categories={categories} />
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
