import { CupGallery } from "@/components/products/cup-gallery";
import Link from "next/link";
import { PageIntro } from "@/components/ui/page-intro";
import { ProductCatalog } from "@/features/catalog/components/product-catalog";
import { catalogService } from "@/features/catalog/services/catalog";
import { prints } from "@/features/catalog/data/products";
import { ButtonLink } from "@/components/ui/button-link";
import { pageMetadata } from "@/lib/metadata";
import { interests, quote } from "@/lib/quote";
export const metadata = pageMetadata(
  "Catálogo de utilidades domésticas e copos religiosos",
  "Conheça os copos plásticos personalizados, suportes, porta-doces e lembrancinhas de festas da Beluga. Consulte materiais e embalagens.",
  "/produtos/",
);
const colors = [
  "#e6ce32",
  "#7795d5",
  "#efbc83",
  "#aaba68",
  "#af5052",
  "#e1dffa",
];
const pp = ["#e1c632", "#3046a0", "#d89b59", "#71a742", "#dcddf2"];
const materials: [string, string, string[]][] = [
  [
    "Policarbonato",
    "Excelente transparência e resistência ao impacto e ao calor. Cristal sob encomenda para a série Guarujá.",
    [],
  ],
  [
    "Sangel",
    "Excelente transparência, resistência química, brilho e boa dureza.",
    colors,
  ],
  ["Poliestireno", "Excelente transparência e brilho.", colors],
  ["Polipropileno", "Excelente brilho e rigidez.", pp],
];
export default async function Catalog() {
  return (
    <>
      <PageIntro
        eyebrow="Catálogo de produtos"
        title="Utilidades domésticas e festas"
        description="Compare as séries, confira as embalagens e consulte a disponibilidade de cada produto com a equipe comercial."
      />
      <CupGallery />
      <section className="section catalog-section">
        <div className="container">
          <h2>Linhas de produtos</h2>
          <ProductCatalog
            products={await catalogService.listProducts()}
            categories={await catalogService.listCategories()}
          />
        </div>
      </section>
      <section className="section collection" id="religiosos">
        <div className="container split">
          <div>
            <p className="eyebrow">LINHA RELIGIOSA</p>
            <h2>Copo da Santa — Nossa Senhora Aparecida</h2>
            <p>
              Cinco estampas para lojas de artigos religiosos, presentes e
              lembranças, distribuidores e eventos religiosos. Consulte as
              combinações com tampas brancas ou marrons.
            </p>
            <div className="actions">
              <ButtonLink
                variant="light"
                href={quote("produtos", "Linha religiosa")}
              >
                Comprar em quantidade
              </ButtonLink>
              <ButtonLink
                variant="light"
                href={quote("revenda", "Revenda de copos religiosos")}
              >
                Consultar revenda
              </ButtonLink>
            </div>
          </div>
          <div className="routes">
            {prints.map((title) => (
              <Link
                href={quote("produtos", "Copo da Santa — " + title)}
                key={title}
              >
                <strong>{title}</strong>Consultar estampa
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="personalizados">
        <div className="container split">
          <div>
            <p className="eyebrow">PERSONALIZAÇÃO</p>
            <h2>Copos plásticos personalizados</h2>
            <p>
              Informe o tema, as cores e a quantidade para avaliar a
              personalização de copos para sua loja ou evento.
            </p>
            <ButtonLink href={quote("produtos", "Copos personalizados")}>
              Cotar copos personalizados
            </ButtonLink>
          </div>
          <div id="utilidades">
            <h3>Festas e utilidades sob consulta</h3>
            <p>
              Os porta-copos Camboriú também servem para decorar mesas,
              distribuir doces e montar lembrancinhas. Selecione uma categoria
              para consultar modelos e disponibilidade.
            </p>
            <div className="actions">
              {interests.produtos.slice(4).map((item) => (
                <ButtonLink
                  key={item}
                  href={quote("produtos", item)}
                  variant="outline"
                >
                  {item}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section section-pale">
        <div className="container">
          <h2>Materiais e cores</h2>
          <p>
            Amostras aproximadas do catálogo impresso. Confirme a tonalidade por
            série.
          </p>
          <div className="materials">
            {materials.map(([name, description, swatches]) => (
              <article key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="actions">
                  {swatches.map((c, i) => {
                    const label = [
                      "Amarelo",
                      "Azul",
                      "Laranja",
                      "Verde",
                      swatches === pp ? "Claro" : "Vermelho",
                      "Claro",
                    ][i];
                    return (
                      <span
                        key={c}
                        style={{ background: c }}
                        role="img"
                        title={label}
                        aria-label={label}
                      />
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
          <p>
            Segundo o catálogo da Beluga, os produtos são recicláveis. O uso de
            matéria-prima reciclada em contato com alimentos depende de
            confirmação de conformidade regulatória.
          </p>
        </div>
      </section>
    </>
  );
}
