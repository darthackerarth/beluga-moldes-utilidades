import { CupGallery } from "@/components/products/cup-gallery";
import { Hero } from "@/components/home/hero";
import { Industry } from "@/components/industry";
import { ButtonLink } from "@/components/ui/button-link";
import { ContactBanner } from "@/components/layout/contact-banner";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
export const metadata = pageMetadata(
  "Injeção plástica, moldes e utilidades domésticas",
  "Terceirize a injeção de componentes, desenvolva moldes e consulte a linha de utilidades domésticas no atacado da Beluga.",
  "/",
);
export default function Home() {
  return (
    <>
      <Hero />
      <CupGallery />
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">A BELUGA</p>
            <h2>Da transformação plástica à prateleira da loja</h2>
            <p>
              Somos uma indústria de transformação plástica. Fabricamos
              componentes sob encomenda para outras empresas e uma linha própria
              de utilidades domésticas para distribuidores, atacadistas e
              lojistas.
            </p>
            <Link className="text-link" href="/sobre/">
              Sobre a Beluga
            </Link>
          </div>
          <div className="routes">
            {[
              [
                "Injeção plástica terceirizada",
                "Lotes, facção industrial e venda de hora-máquina",
                "/solucoes/#injecao",
              ],
              [
                "Ferramentaria e moldes",
                "Construção e manutenção preventiva",
                "/solucoes/#moldes",
              ],
              [
                "Utilidades domésticas e festas",
                "Copos, suportes, potes, pratos e lembrancinhas",
                "/produtos/",
              ],
              [
                "Copos personalizados e religiosos",
                "Estampas para eventos, presentes e revenda",
                "/produtos/#personalizados",
              ],
            ].map(([title, text, url]) => (
              <Link key={url} href={url}>
                <strong>{title}</strong>
                {text}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Industry />
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">ATACADO E DISTRIBUIÇÃO</p>
            <h2>Compre direto da indústria</h2>
            <p>
              Escolha entre cinco séries de copos, suportes Camboriú e a coleção
              Copo da Santa. Consulte cores, materiais e condições para pedidos
              em quantidade.
            </p>
          </div>
          <div className="actions">
            <ButtonLink href="/revendedores/">
              Tornar-se um revendedor
            </ButtonLink>
            <ButtonLink variant="outline" href="/produtos/#religiosos">
              Explorar a linha religiosa
            </ButtonLink>
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
