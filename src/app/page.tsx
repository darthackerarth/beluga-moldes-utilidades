import Image from "next/image";
import Link from "next/link";
import {
  Blocks,
  Box,
  Crosshair,
  Layers3,
  MessagesSquare,
  ScanLine,
  Shapes,
} from "lucide-react";
import { Hero } from "@/components/home/hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { ContactBanner } from "@/components/layout/contact-banner";
import { ProductCard } from "@/components/products/product-card";
import { catalogService } from "@/features/catalog/services/catalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Moldes e soluções em plástico",
  "Conheça a Beluga Moldes e Utilidades e explore moldes para injeção plástica, componentes e aplicações industriais.",
  "/",
);

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    catalogService.listCategories(),
    catalogService.listProducts({ limit: 3 }),
  ]);
  const icons = [Layers3, Box, Blocks];
  return (
    <>
      <Hero />
      <section className="section">
        <div className="container intro-grid">
          <SectionHeading
            eyebrow="ESSÊNCIA BELUGA"
            title={
              <>
                A forma certa de pensar
                <br className="hidden lg:block" /> novas possibilidades.
              </>
            }
          />
          <div className="intro-text">
            <p>
              A Beluga Moldes e Utilidades atua no segmento de moldes
              industriais para a fabricação de peças e produtos plásticos.
            </p>
            <p>
              É nesse encontro entre projeto, forma e aplicação que apresentamos
              nossas soluções. Um espaço para conhecer possibilidades e iniciar
              uma conversa sobre o que a sua indústria precisa.
            </p>
            <Link href="/sobre/" className="text-link">
              Conheça a Beluga
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-pale">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="NOSSAS SOLUÇÕES"
              title={
                <>
                  Diferentes formas.
                  <br />O mesmo cuidado.
                </>
              }
            />
            <p className="max-w-[340px] text-sm text-[#526779]">
              Conheça as frentes de atuação propostas para conectar seu projeto
              ao universo do plástico.
            </p>
          </div>
          <div className="solution-grid">
            {categories.filter((category) => category.id !== "mesa").map((category, index) => {
              const Icon = icons[index];
              return (
                <article className="solution-card" key={category.id}>
                  <Link
                    href={`/solucoes/#${category.id}`}
                    className="solution-image block"
                    aria-label={`Conhecer ${category.title.toLowerCase()}`}
                  >
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 650px) 100vw, 33vw"
                    />
                  </Link>
                  <div className="solution-body">
                    <Icon
                      className="solution-icon"
                      size={25}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <Link
                      href={`/solucoes/#${category.id}`}
                      className="text-link"
                    >
                      Saiba mais
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="section-note">
            Categorias provisórias para validação. Imagens de referência, sem
            vínculo com instalações ou produtos próprios.
          </p>
        </div>
      </section>
      <section className="quality-section">
        <div className="container quality-grid">
          <SectionHeading
            eyebrow="O VALOR DOS DETALHES"
            title={
              <>
                Qualidade começa
                <br />
                com atenção.
              </>
            }
            light
          >
            <p>
              Cada aplicação tem suas particularidades. Entender a necessidade,
              organizar as informações e observar os detalhes são princípios que
              orientam esta proposta de atuação.
            </p>
          </SectionHeading>
          <div className="quality-list">
            {[
              {
                icon: Crosshair,
                title: "Precisão como princípio",
                text: "Um olhar atento à forma, à função e aos requisitos de cada aplicação.",
              },
              {
                icon: ScanLine,
                title: "Clareza em cada etapa",
                text: "Informações bem definidas para alinhar expectativas desde a primeira conversa.",
              },
              {
                icon: MessagesSquare,
                title: "Seu projeto em perspectiva",
                text: "Espaço para entender o contexto de uso e conversar sobre as possibilidades.",
              },
            ].map((item) => (
              <div className="quality-item" key={item.title}>
                <item.icon size={25} strokeWidth={1.3} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="FORMAS QUE GANHAM APLICAÇÃO"
              title="Um olhar sobre as possibilidades."
            />
            <ButtonLink href="/produtos/" variant="outline">
              Explorar o catálogo
            </ButtonLink>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={
                  categories.find(
                    (category) => category.id === product.categoryId,
                  )?.shortTitle ?? ""
                }
              />
            ))}
          </div>
          <p className="section-note flex items-start gap-2">
            <Shapes size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            Consulte a Beluga para confirmar aplicações
            e disponibilidade.
          </p>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
