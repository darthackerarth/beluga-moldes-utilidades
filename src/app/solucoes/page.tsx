import Image from "next/image";
import { PageIntro } from "@/components/ui/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { ReferenceNote } from "@/components/ui/reference-note";
import { ContactBanner } from "@/components/layout/contact-banner";
import { catalogService } from "@/features/catalog/services/catalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Soluções industriais",
  "Explore as categorias propostas para a Beluga: moldes para injeção plástica, componentes plásticos e utilidades industriais.",
  "/solucoes/",
);
const details = {
  moldes: {
    subtitle: "O projeto ganha forma no molde.",
    points: [
      "Geometria e aplicação da peça",
      "Configuração do ferramental a definir",
      "Requisitos técnicos sob consulta",
    ],
  },
  componentes: {
    subtitle: "Peças que encontram sua função.",
    points: [
      "Necessidades de uso e montagem",
      "Materiais e acabamentos a confirmar",
      "Referências para conversar sobre seu projeto",
    ],
  },
  utilidades: {
    subtitle: "Possibilidades para o dia a dia industrial.",
    points: [
      "Contexto e finalidade da aplicação",
      "Compatibilidade a ser avaliada",
      "Escopo de atendimento a confirmar",
    ],
  },
};
export default async function SolutionsPage() {
  const categories = await catalogService.listCategories();
  return (
    <>
      <PageIntro
        eyebrow="Soluções"
        title="Do primeiro traço à aplicação."
        description="Conheça possibilidades no universo de moldes e produtos plásticos. O melhor ponto de partida é entender o que o seu projeto precisa."
      />
      <section className="section">
        <div className="container">
          {categories.map((category) => (
            <article
              className="solution-detail"
              key={category.id}
              id={category.id}
            >
              <div className="solution-detail-photo">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 650px) 100vw, 50vw"
                />
                <span className="image-label">Fotografia ilustrativa</span>
              </div>
              <div className="solution-detail-copy">
                <p className="card-category">{category.title}</p>
                <h2>{details[category.id].subtitle}</h2>
                <p>{category.description}</p>
                <ul>
                  {details[category.id].points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ButtonLink href="/contato/" variant="outline">
                  Conversar sobre esta solução
                </ButtonLink>
              </div>
            </article>
          ))}
          <div className="solutions-end-note">
            <ReferenceNote>
              Categorias e descrições provisórias. A apresentação não confirma
              serviços, equipamentos ou capacidades específicas da Beluga.
              Consulte a empresa para validar seu projeto.
            </ReferenceNote>
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
