import Image from "next/image";
import { Crosshair, Handshake, Lightbulb } from "lucide-react";
import { PageIntro } from "@/components/ui/page-intro";
import { SectionHeading } from "@/components/ui/section-heading";
import { ReferenceNote } from "@/components/ui/reference-note";
import { ContactBanner } from "@/components/layout/contact-banner";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "A Beluga",
  "Conheça a proposta institucional da Beluga Moldes e Utilidades, sua missão e seus princípios para moldes e componentes plásticos.",
  "/sobre/",
);

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="A Beluga"
        title="Uma visão atenta a cada detalhe."
        description="Moldes e peças plásticas fazem parte de inúmeras soluções. Conheça a Beluga e sua atuação no segmento de moldes para a fabricação de componentes plásticos."
      />
      <section className="section">
        <div className="container about-story">
          <div>
            <div className="about-photo">
              <Image
                src="/images/mold.webp"
                alt="Superfícies metálicas e elementos usinados de um molde de injeção plástica — referência industrial"
                fill
                sizes="(max-width: 650px) 100vw, 50vw"
              />
            </div>
            <p className="image-credit-caption">
              Fotografia ilustrativa. Não representa instalações da Beluga.
            </p>
          </div>
          <div className="story-copy">
            <SectionHeading
              eyebrow="QUEM SOMOS"
              title="Entre o projeto e a peça, existe um mundo de possibilidades."
            />
            <p>
              A Beluga Moldes e Utilidades atua com moldes industriais
              utilizados na fabricação de componentes e produtos plásticos.
            </p>
            <p>
              Este site apresenta o segmento em que a empresa está inserida e
              abre espaço para o diálogo com quem busca informações sobre
              moldes, peças e aplicações industriais.
            </p>
            <ReferenceNote>
              Apresentação institucional provisória. Missão, valores e escopo de
              atendimento abaixo serão validados pela empresa.
            </ReferenceNote>
          </div>
        </div>
      </section>
      <section className="section section-pale">
        <div className="container">
          <div className="mission-grid">
            <SectionHeading
              eyebrow="NOSSA MISSÃO · PROPOSTA"
              title="Dar forma a possibilidades."
            />
            <p>
              Conectar necessidades industriais a soluções em moldes e produtos
              plásticos, com atenção aos detalhes, comunicação clara e
              responsabilidade em cada relação.
            </p>
          </div>
          <SectionHeading
            eyebrow="VALORES · PROPOSTA"
            title="Princípios que dão direção."
          />
          <div className="values-grid">
            {[
              {
                icon: Crosshair,
                title: "Cuidado técnico",
                description:
                  "Valorizar a compreensão de cada requisito e a atenção aos detalhes que influenciam a aplicação.",
              },
              {
                icon: Handshake,
                title: "Relações transparentes",
                description:
                  "Construir o diálogo com clareza sobre escopo, possibilidades e informações de cada projeto.",
              },
              {
                icon: Lightbulb,
                title: "Evolução contínua",
                description:
                  "Manter abertura para aprender, rever processos e acompanhar as necessidades da indústria.",
              },
            ].map((value) => (
              <article className="value-item" key={value.title}>
                <value.icon size={27} strokeWidth={1.4} aria-hidden="true" />
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container intro-grid">
          <SectionHeading
            eyebrow="COMPROMISSO COM A QUALIDADE"
            title="O detalhe faz parte do todo."
          />
          <div className="intro-text">
            <p>
              Qualidade envolve entender o uso de uma peça, definir suas
              necessidades e manter as informações organizadas. Esses princípios
              compõem a proposta institucional apresentada aqui.
            </p>
            <p>
              Capacidades produtivas, materiais, tolerâncias, prazos e serviços
              específicos devem ser confirmados diretamente com a Beluga para
              cada projeto.
            </p>
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
