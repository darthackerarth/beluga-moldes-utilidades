import { Industry } from "@/components/industry";
import { ButtonLink } from "@/components/ui/button-link";
import { PageIntro } from "@/components/ui/page-intro";
import { pageMetadata } from "@/lib/metadata";
import { quote } from "@/lib/quote";
export const metadata = pageMetadata(
  "Injeção plástica terceirizada e ferramentaria",
  "Fabricação de moldes plásticos, injeção com molde do cliente, facção industrial e venda de hora-máquina. Consulte a viabilidade do seu lote.",
  "/solucoes/",
);
export default function Solutions() {
  return (
    <>
      <PageIntro
        eyebrow="Soluções industriais"
        title="Injeção plástica e ferramentaria"
        description="Contrate capacidade para um lote ou desenvolva um componente plástico sob encomenda."
      />
      <section className="section" id="injecao">
        <div className="container split">
          <div id="componentes">
            <p className="eyebrow">FACÇÃO INDUSTRIAL E HORA-MÁQUINA</p>
            <h2>Terceirização de injeção plástica</h2>
            <p>
              Se o planejamento e controle da produção (PCP) prevê um pico de
              demanda, transfira parte dos lotes para aliviar a carga nas suas
              máquinas. Gestores de produção e compradores podem consultar a
              venda de hora-máquina ou a fabricação de componentes sob
              encomenda.
            </p>
            <p>
              A Beluga trabalha com confidencialidade comercial, controle de
              qualidade e manutenção interna das ferramentas.
            </p>
            <ButtonLink href={quote("industrial")}>
              Cotar injeção plástica
            </ButtonLink>
          </div>
          <div className="panel">
            <h3>Precisa ampliar sua capacidade produtiva?</h3>
            <p>
              Consulte nossa disponibilidade de máquinas e solicite um
              orçamento. Informe a quantidade de peças, o prazo e se já tem um
              molde.
            </p>
            <ButtonLink href={quote("industrial", "Terceirização de produção")}>
              Terceirizar minha produção
            </ButtonLink>
          </div>
        </div>
      </section>
      <Industry />
      <section className="section" id="moldes">
        <div className="container split">
          <div>
            <p className="eyebrow">FERRAMENTARIA PRÓPRIA</p>
            <h2>Fabricação de moldes plásticos</h2>
            <p>
              Integramos ferramentaria e produção para desenvolver soluções de
              fabricação, construir novos moldes e injetar peças com ferramentas
              fornecidas pela sua empresa. Também fazemos manutenção preventiva
              de moldes.
            </p>
          </div>
          <div>
            <h3>Aplicações sob avaliação técnica</h3>
            <p>
              Avaliamos projetos para indústria elétrica, construção civil,
              agronegócio, autopeças, bens de consumo e fabricantes de
              componentes plásticos. A viabilidade depende das características
              da peça e do molde.
            </p>
            <div className="actions">
              <ButtonLink
                href={quote("industrial", "Desenvolvimento de moldes")}
              >
                Cotar desenvolvimento de molde
              </ButtonLink>
              <ButtonLink
                variant="outline"
                href={quote("industrial", "Componentes sob encomenda")}
              >
                Cotar peças
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
