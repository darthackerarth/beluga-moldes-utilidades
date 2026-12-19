import { PageIntro } from "@/components/ui/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { pageMetadata } from "@/lib/metadata";
import { quote } from "@/lib/quote";
export const metadata = pageMetadata(
  "Utilidades domésticas no atacado",
  "Compra direta da indústria para distribuidores, atacadistas, lojistas e revendedores independentes. Solicite uma tabela de fábrica.",
  "/revendedores/",
);
export default function Resale() {
  return (
    <>
      <PageIntro
        eyebrow="Distribuidores e revendedores"
        title="Utilidades domésticas no atacado"
        description="Compre direto da indústria. Consulte condições comerciais e opções de materiais e cores para pedidos em quantidade."
      />
      <section className="section">
        <div className="container split">
          <div>
            <h2>Escolha a linha para o seu público</h2>
            <p>
              Para distribuidores, atacadistas, revendedores independentes e
              lojas de utilidades domésticas, embalagens ou festas, consulte
              copos, suportes, potes e lembrancinhas.
            </p>
            <p>
              Lojas de artigos religiosos e de presentes também podem consultar
              a coleção Copo da Santa.
            </p>
            <ButtonLink variant="outline" href="/produtos/">
              Ver produtos
            </ButtonLink>
          </div>
          <div className="panel">
            <h3>Atendimento comercial personalizado</h3>
            <p>
              Informe sua cidade, o tipo de estabelecimento e os produtos de
              interesse para consultar condições de venda.
            </p>
            <div className="actions">
              {[
                ["Cadastro de revendedores", "Tornar-se um revendedor"],
                ["Tabela de fábrica", "Solicitar tabela de fábrica"],
                ["Condições de atacado", "Consultar condições de atacado"],
                ["Catálogo comercial", "Solicitar catálogo comercial"],
              ].map(([topic, label], i) => (
                <ButtonLink
                  key={topic}
                  variant={i ? "outline" : "primary"}
                  href={quote("revenda", topic)}
                >
                  {label}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
