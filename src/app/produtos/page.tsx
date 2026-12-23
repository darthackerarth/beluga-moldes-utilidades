import { PageIntro } from "@/components/ui/page-intro";
import { ReferenceNote } from "@/components/ui/reference-note";
import { ProductCatalog } from "@/features/catalog/components/product-catalog";
import { catalogService } from "@/features/catalog/services/catalog";
import { ContactBanner } from "@/components/layout/contact-banner";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Produtos e aplicações",
  "Explore o catálogo da Beluga Moldes e Utilidades. Utilidades de mesa, moldes e peças plásticas.",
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
        description="Conheça as utilidades de mesa da Beluga e explore referências de moldes e componentes industriais."
      />
      <section className="section catalog-section">
        <div className="container">
          <ReferenceNote>
            Consulte a Beluga para confirmar cores e disponibilidade. Os itens
            industriais marcados como referência são ilustrativos.
          </ReferenceNote>
          <details className="catalog-materials">
            <summary>Materiais e cores das utilidades de mesa</summary>
            <p>Segundo o catálogo da Beluga, todos os produtos da linha são recicláveis.</p>
            <p><strong>Policarbonato</strong> — Excelente transparência e resistência ao impacto e ao calor.</p>
            <p><strong>Sangel</strong> — Excelente transparência, resistência química, brilho e boa dureza.</p>
            <p><strong>Poliestireno</strong> — Excelente transparência e brilho.</p>
            <p><strong>Polipropileno</strong> — Excelente brilho e rigidez.</p>
            <p>As fotos de poliestireno e Sangel ilustram amarelo, azul, laranja, verde claro, vermelho e um tom claro ou cinza. Para polipropileno, mostram amarelo, azul, laranja, verde e um tom claro ou cinza. Os tons são aproximados. Confirme os nomes e a disponibilidade com a Beluga.</p>
          </details>
          <ProductCatalog products={products} categories={categories} />
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
