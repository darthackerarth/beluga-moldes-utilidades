import { PageIntro } from "@/components/ui/page-intro";
import { Industry } from "@/components/industry";
import { ButtonLink } from "@/components/ui/button-link";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Sobre a Beluga",
  "Indústria de transformação plástica e fabricante de utilidades domésticas com ferramentaria própria e cinco máquinas injetoras.",
  "/sobre/",
);
export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="Sobre a Beluga"
        title="Beluga Moldes e Utilidades"
        description="Somos uma indústria de transformação plástica com ferramentaria própria. Produzimos peças para outras empresas e fabricamos utilidades domésticas para revenda."
      />
      <section className="section">
        <div className="container split">
          <div>
            <h2>Para a indústria</h2>
            <p>
              Desenvolvemos moldes e produzimos componentes sob encomenda. Se
              você já tem a ferramenta, avaliamos a injeção do seu lote e a
              necessidade de manutenção preventiva.
            </p>
            <ButtonLink href="/solucoes/">Conhecer os serviços</ButtonLink>
          </div>
          <div>
            <h2>Para o comércio</h2>
            <p>
              Como fabricante de utilidades domésticas e fornecedor de produtos
              plásticos, atendemos consultas de distribuidores, lojas e
              revendedores. Nossa linha inclui copos, suportes e artigos para
              festas.
            </p>
            <ButtonLink href="/produtos/">Consultar catálogo</ButtonLink>
          </div>
        </div>
      </section>
      <Industry />
    </>
  );
}
